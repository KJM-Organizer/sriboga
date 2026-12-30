<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Participant;
use App\Models\Payment;
use App\Models\Ticket;
use App\Models\TicketCategory;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class OrderController extends Controller
{
    private const RUN_ADMIN_FEE = 5000;

    public function myTickets(Request $request): JsonResponse
    {
        $userId = $request->query('user_id');
        $email = $request->query('email');

        if (! $userId && ! $email) {
            return response()->json(['tickets' => []]);
        }

        $orders = Order::with(['user', 'orderItems.ticketCategory', 'participants.ticket', 'payments'])
            ->where('status', 'paid')
            ->when($userId, fn ($q) => $q->where('user_id', $userId))
            ->when(! $userId && $email, fn ($q) => $q->whereHas('user', fn ($u) => $u->where('email', strtolower($email))))
            ->latest()
            ->get();

        $tickets = [];
        foreach ($orders as $order) {
            $payment = $order->payments->last();
            foreach ($order->participants as $participant) {
                if (! $participant->ticket) {
                    continue;
                }
                $item = $order->orderItems->firstWhere('id', $participant->order_item_id);
                $cat = $item?->ticketCategory;
                if ($cat && $cat->isRun()) {
                    $tickets[] = $this->formatTicket($order, $cat, $participant, $participant->ticket, $payment);
                }
            }
        }

        return response()->json(['tickets' => $tickets]);
    }

    public function checkoutSimulate(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'user_id' => ['required', 'integer', 'exists:users,id'],
            'payment_method' => ['required', 'string', 'in:qris,va,ewallet,transfer'],
            'items' => ['required', 'array', 'min:1'],
            'items.*.ticket_category_id' => ['required', 'integer', 'exists:ticket_categories,id'],
            'items.*.quantity' => ['required', 'integer', 'min:1', 'max:5'],
            'participants' => ['required', 'array', 'min:1'],
            'participants.*.ticket_category_id' => ['required', 'integer', 'exists:ticket_categories,id'],
            'participants.*.full_name' => ['required', 'string', 'min:2', 'max:150'],
            'participants.*.email' => ['required', 'email', 'max:191'],
            'participants.*.phone' => ['required', 'string', 'min:8', 'max:25'],
            'participants.*.city' => ['nullable', 'string', 'max:100'],
            'participants.*.gender' => ['nullable', 'in:male,female'],
            'participants.*.date_of_birth' => ['nullable', 'date'],
            'participants.*.identity_number' => ['nullable', 'string', 'max:50'],
            'participants.*.jersey_size' => ['nullable', 'in:XS,S,M,L,XL,XXL'],
            'participants.*.emergency_contact' => ['nullable', 'string', 'max:100'],
        ]);

        $user = User::findOrFail($validated['user_id']);

        $result = DB::transaction(function () use ($validated, $user) {
            $subtotal = 0;
            $hasRunItem = false;
            $lockedCategories = [];

            foreach ($validated['items'] as $reqItem) {
                $catId = (int) $reqItem['ticket_category_id'];
                $qty = (int) $reqItem['quantity'];

                /** @var TicketCategory $cat */
                $cat = TicketCategory::whereKey($catId)->lockForUpdate()->firstOrFail();

                if ($cat->status !== 'active' || $cat->availableQuota() < $qty) {
                    throw ValidationException::withMessages([
                        'items' => ["Kuota untuk kategori {$cat->name} tidak mencukupi (tersisa {$cat->availableQuota()})."],
                    ]);
                }

                $participantsForCat = collect($validated['participants'])
                    ->where('ticket_category_id', $catId)
                    ->values();

                if ($participantsForCat->count() !== $qty) {
                    throw ValidationException::withMessages([
                        'participants' => ["Jumlah data peserta untuk {$cat->name} harus sebanyak {$qty} orang."],
                    ]);
                }

                if ($cat->isRun()) {
                    $hasRunItem = true;
                    foreach ($participantsForCat as $idx => $pData) {
                        if (empty($pData['gender']) || empty($pData['date_of_birth']) || empty($pData['jersey_size']) || empty($pData['emergency_contact'])) {
                            throw ValidationException::withMessages([
                                'participants' => ["Peserta #" . ($idx + 1) . " ({$cat->name}) wajib mengisi gender, tanggal lahir, ukuran jersey, dan kontak darurat."],
                            ]);
                        }
                    }
                }

                $cat->increment('sold', $qty);
                if ($cat->fresh()->availableQuota() === 0) {
                    $cat->update(['status' => 'sold_out']);
                }

                $lineSubtotal = (float) $cat->price * $qty;
                $subtotal += $lineSubtotal;
                $lockedCategories[$catId] = [
                    'model' => $cat,
                    'qty' => $qty,
                    'unit_price' => (float) $cat->price,
                    'subtotal' => $lineSubtotal,
                    'participants' => $participantsForCat,
                ];
            }

            $adminFee = $hasRunItem ? self::RUN_ADMIN_FEE : 0;
            $totalAmount = $subtotal + $adminFee;
            $orderCode = 'SRB-2027-' . random_int(100000, 999999);

            $order = Order::create([
                'user_id' => $user->id,
                'order_code' => $orderCode,
                'admin_fee' => $adminFee,
                'total_amount' => $totalAmount,
                'status' => 'pending',
                'expires_at' => now()->addMinutes(15),
            ]);

            $issuedTickets = [];

            foreach ($lockedCategories as $catData) {
                $cat = $catData['model'];
                $orderItem = OrderItem::create([
                    'order_id' => $order->id,
                    'ticket_category_id' => $cat->id,
                    'quantity' => $catData['qty'],
                    'unit_price' => $catData['unit_price'],
                    'subtotal' => $catData['subtotal'],
                ]);

                foreach ($catData['participants'] as $pData) {
                    $participant = Participant::create([
                        'order_id' => $order->id,
                        'order_item_id' => $orderItem->id,
                        'full_name' => trim($pData['full_name']),
                        'email' => strtolower(trim($pData['email'])),
                        'phone' => trim($pData['phone']),
                        'city' => isset($pData['city']) ? trim($pData['city']) : null,
                        'gender' => $pData['gender'] ?? null,
                        'date_of_birth' => $pData['date_of_birth'] ?? null,
                        'identity_number' => $pData['identity_number'] ?? null,
                        'jersey_size' => $pData['jersey_size'] ?? null,
                        'emergency_contact' => isset($pData['emergency_contact']) ? trim($pData['emergency_contact']) : null,
                    ]);

                    $ticket = $this->issueTicketForParticipant($cat, $participant);
                    $issuedTickets[] = ['cat' => $cat, 'participant' => $participant, 'ticket' => $ticket];
                }
            }

            // Simulation payment mode: record payment & transition order to paid
            $payment = Payment::create([
                'order_id' => $order->id,
                'payment_method' => $validated['payment_method'],
                'payment_reference' => 'SIM-' . strtoupper($validated['payment_method']) . '-' . random_int(10000, 99999),
                'midtrans_order_id' => 'MID-' . $orderCode,
                'transaction_id' => 'sim-tx-' . Str::lower(Str::random(10)),
                'transaction_status' => 'settlement',
                'payment_type' => $validated['payment_method'],
                'gross_amount' => $totalAmount,
                'fraud_status' => 'accept',
                'paid_at' => now(),
            ]);

            $order->update(['status' => 'paid']);

            $formattedTickets = array_map(
                fn ($row) => $this->formatTicket($order, $row['cat'], $row['participant'], $row['ticket'], $payment),
                $issuedTickets
            );

            return [
                'order_id' => $order->order_code,
                'subtotal' => $subtotal,
                'admin_fee' => $adminFee,
                'total_amount' => $totalAmount,
                'payment_method' => $payment->payment_method,
                'issued_at' => $payment->paid_at?->toIso8601String(),
                'tickets' => $formattedTickets,
            ];
        });

        return response()->json($result, 201);
    }

    public function midtransWebhook(Request $request): JsonResponse
    {
        $serverKey = config('services.midtrans.server_key', env('MIDTRANS_SERVER_KEY', ''));
        $orderId = (string) $request->input('order_id', '');
        $statusCode = (string) $request->input('status_code', '');
        $grossAmount = (string) $request->input('gross_amount', '');
        $signatureKey = (string) $request->input('signature_key', '');

        if ($serverKey !== '') {
            $expected = hash('sha512', $orderId . $statusCode . $grossAmount . $serverKey);
            if (! hash_equals($expected, $signatureKey)) {
                return response()->json(['message' => 'Invalid signature'], 403);
            }
        }

        $txStatus = (string) $request->input('transaction_status', '');
        $fraudStatus = (string) $request->input('fraud_status', 'accept');

        DB::transaction(function () use ($request, $orderId, $txStatus, $fraudStatus) {
            $payment = Payment::where('midtrans_order_id', $orderId)->lockForUpdate()->first();
            if (! $payment) {
                return;
            }

            $order = Order::with(['orderItems.ticketCategory', 'participants'])->whereKey($payment->order_id)->lockForUpdate()->first();
            if (! $order) {
                return;
            }

            $payment->update([
                'transaction_id' => $request->input('transaction_id', $payment->transaction_id),
                'transaction_status' => $txStatus,
                'payment_type' => $request->input('payment_type', $payment->payment_type),
                'fraud_status' => $fraudStatus,
                'paid_at' => in_array($txStatus, ['settlement', 'capture'], true) ? now() : $payment->paid_at,
            ]);

            $isSettled = $txStatus === 'settlement' || ($txStatus === 'capture' && $fraudStatus === 'accept');
            if ($isSettled && $order->status !== 'paid') {
                $order->update(['status' => 'paid']);
                foreach ($order->participants as $participant) {
                    $item = $order->orderItems->firstWhere('id', $participant->order_item_id);
                    $cat = $item?->ticketCategory;
                    if ($cat) {
                        $this->issueTicketForParticipant($cat, $participant);
                    }
                }
            } elseif (in_array($txStatus, ['expire', 'cancel', 'deny'], true) && $order->status === 'pending') {
                $order->update(['status' => $txStatus === 'expire' ? 'expired' : 'cancelled']);
                foreach ($order->orderItems as $item) {
                    $cat = TicketCategory::whereKey($item->ticket_category_id)->lockForUpdate()->first();
                    if ($cat) {
                        $newSold = max(0, $cat->sold - $item->quantity);
                        $cat->update([
                            'sold' => $newSold,
                            'status' => ($cat->status === 'sold_out' && $newSold < $cat->quota) ? 'active' : $cat->status,
                        ]);
                    }
                }
            }
        });

        return response()->json(['status' => 'ok']);
    }

    private function issueTicketForParticipant(TicketCategory $cat, Participant $participant): Ticket
    {
        if ($cat->isRun()) {
            $catTag = Str::contains($cat->name, '10K') ? '10K' : '5K';
            $prefix = 'SRB-' . $catTag . '-';
            $bib = $catTag . '-' . str_pad((string) $participant->id, 4, '0', STR_PAD_LEFT);
        } else {
            $prefix = $cat->entry_deadline ? 'FEST-EARLY-' : 'FEST-REG-';
            $bib = null;
        }

        return Ticket::firstOrCreate(
            ['participant_id' => $participant->id],
            [
                'ticket_code' => $prefix . strtoupper(Str::random(6)),
                'qr_code' => 'QR-' . Str::uuid(),
                'bib_number' => $bib,
                'status' => 'active',
            ]
        );
    }

    private function formatTicket(
        Order $order,
        ?TicketCategory $cat,
        Participant $participant,
        Ticket $ticket,
        ?Payment $payment
    ): array {
        $is10k = $cat ? Str::contains($cat->name, '10K') : Str::contains($ticket->ticket_code, '10K');
        $catId = $is10k ? '10k' : '5k';

        return [
            'ticketId' => $ticket->ticket_code,
            'qrCode' => $ticket->qr_code,
            'bibNumber' => $ticket->bib_number ?? (strtoupper($catId) . '-' . str_pad((string) $participant->id, 4, '0', STR_PAD_LEFT)),
            'orderId' => $order->order_code,
            'userId' => $order->user_id,
            'buyerEmail' => $order->user?->email ?? $participant->email,
            'categoryId' => $catId,
            'categoryName' => $cat?->name ?? ($is10k ? '10K Competitive Race Run' : '5K Fun & Community Run'),
            'distance' => $is10k ? '10 KM' : '5 KM',
            'flagOff' => '06.00 WIB',
            'price' => (float) ($cat?->price ?? 0),
            'participantName' => $participant->full_name,
            'participantEmail' => $participant->email,
            'participantPhone' => $participant->phone,
            'identityNumber' => $participant->identity_number ?? '',
            'jerseySize' => $participant->jersey_size,
            'emergencyContact' => $participant->emergency_contact,
            'paymentMethod' => strtoupper($payment?->payment_method ?? 'SIMULASI'),
            'status' => $ticket->status === 'active' ? 'PAID & VALID' : strtoupper($ticket->status),
            'gate' => $is10k ? 'GATE A — 10K RUNNERS' : 'GATE B — 5K RUNNERS',
            'checkInTime' => '04.30–05.30 WIB (Runner Gathering)',
            'eventDate' => 'Minggu, 30 Mei 2027',
            'venue' => 'Sam Poo Kong, Jl. Simongan No. 129, Semarang Barat',
            'issuedAt' => $ticket->created_at?->toIso8601String(),
        ];
    }
}
