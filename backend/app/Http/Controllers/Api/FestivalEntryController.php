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
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Validation\ValidationException;

class FestivalEntryController extends Controller
{
    public function index(): JsonResponse
    {
        $entries = Ticket::with(['participant.orderItem.ticketCategory', 'participant.order'])
            ->whereHas('participant.orderItem.ticketCategory', fn ($q) => $q->where('event_type', 'festival'))
            ->latest()
            ->limit(50)
            ->get();

        return response()->json(['entries' => $entries]);
    }

    /**
     * Register & pay (simulated) for Sriboga Festival Day 1 or Day 2 using the unified 8-table schema.
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'full_name' => ['required', 'string', 'min:2', 'max:150'],
            'city' => ['required', 'string', 'min:2', 'max:100'],
            'phone' => ['required', 'string', 'min:8', 'max:25'],
            'email' => ['required', 'email', 'max:191'],
            'ticket_category_id' => ['required', 'integer', 'exists:ticket_categories,id'],
            'payment_method' => ['required', 'string', 'max:80'],
        ]);

        $entryData = DB::transaction(function () use ($validated) {
            /** @var TicketCategory $cat */
            $cat = TicketCategory::whereKey($validated['ticket_category_id'])->lockForUpdate()->firstOrFail();

            if (! $cat->isFestival()) {
                throw ValidationException::withMessages([
                    'ticket_category_id' => ['Kategori yang dipilih bukan kategori tiket masuk festival.'],
                ]);
            }

            if ($cat->status !== 'active' || $cat->availableQuota() < 1) {
                throw ValidationException::withMessages([
                    'ticket_category_id' => ["Kuota untuk {$cat->name} sudah habis."],
                ]);
            }

            $email = strtolower(trim($validated['email']));
            $user = User::where('email', $email)->first();
            if (! $user) {
                $user = User::create([
                    'name' => trim($validated['full_name']),
                    'email' => $email,
                    'phone' => trim($validated['phone']),
                    'role' => 'customer',
                    'password' => Hash::make(Str::random(24)),
                ]);
            }

            $cat->increment('sold', 1);
            if ($cat->fresh()->availableQuota() === 0) {
                $cat->update(['status' => 'sold_out']);
            }

            $orderCode = 'FEST-ORD-' . random_int(100000, 999999);
            $price = (float) $cat->price;

            $order = Order::create([
                'user_id' => $user->id,
                'order_code' => $orderCode,
                'admin_fee' => 0,
                'total_amount' => $price,
                'status' => 'paid',
                'expires_at' => now()->addMinutes(15),
            ]);

            $orderItem = OrderItem::create([
                'order_id' => $order->id,
                'ticket_category_id' => $cat->id,
                'quantity' => 1,
                'unit_price' => $price,
                'subtotal' => $price,
            ]);

            $participant = Participant::create([
                'order_id' => $order->id,
                'order_item_id' => $orderItem->id,
                'full_name' => trim($validated['full_name']),
                'email' => $email,
                'phone' => trim($validated['phone']),
                'city' => trim($validated['city']),
            ]);

            $prefix = $cat->entry_deadline ? 'FEST-EARLY-' : 'FEST-REG-';
            $ticket = Ticket::create([
                'participant_id' => $participant->id,
                'ticket_code' => $prefix . random_int(100000, 999999),
                'qr_code' => 'QR-' . Str::uuid(),
                'bib_number' => null,
                'status' => 'active',
            ]);

            $paymentMethodSlug = Str::slug($validated['payment_method'], '_');
            Payment::create([
                'order_id' => $order->id,
                'payment_method' => $validated['payment_method'],
                'payment_reference' => 'SIM-FEST-' . random_int(10000, 99999),
                'midtrans_order_id' => 'MID-' . $orderCode,
                'transaction_id' => 'sim-fest-' . Str::lower(Str::random(10)),
                'transaction_status' => 'settlement',
                'payment_type' => $paymentMethodSlug,
                'gross_amount' => $price,
                'fraud_status' => 'accept',
                'paid_at' => now(),
            ]);

            $isEarly = $cat->entry_deadline !== null;

            return [
                'id' => $ticket->id,
                'uniqueId' => $ticket->ticket_code,
                'qrCode' => $ticket->qr_code,
                'fullName' => $participant->full_name,
                'city' => $participant->city,
                'phone' => $participant->phone,
                'email' => $participant->email,
                'category' => [
                    'id' => $isEarly ? 'early-entry' : 'regular-entry',
                    'dbId' => $cat->id,
                    'name' => $cat->name,
                    'eventDate' => $cat->event_date?->format('Y-m-d'),
                    'timeWindow' => $isEarly ? 'Sebelum 16.00 WIB (Hangus >= 16.00)' : '10.00 – 22.00 WIB (Bebas Jam)',
                    'price' => $price,
                ],
                'paymentMethod' => $validated['payment_method'],
                'printedAtIso' => $ticket->created_at->toIso8601String(),
            ];
        });

        return response()->json(['entry' => $entryData], 201);
    }
}
