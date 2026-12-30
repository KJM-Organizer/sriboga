<?php

namespace Tests\Feature;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Participant;
use App\Models\Payment;
use App\Models\Ticket;
use App\Models\TicketCategory;
use App\Models\User;
use Illuminate\Database\QueryException;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use RuntimeException;
use Tests\TestCase;

class TicketingDatabaseTest extends TestCase
{
    use RefreshDatabase;

    private function createRunCategories(): array
    {
        $cat5k = TicketCategory::create([
            'event_type' => 'run',
            'name' => '5K Fun & Community Run',
            'description' => '5K Run',
            'event_date' => '2027-05-30',
            'price' => 245000,
            'quota' => 5,
            'sold' => 0,
            'status' => 'active',
        ]);

        $cat10k = TicketCategory::create([
            'event_type' => 'run',
            'name' => '10K Competitive Race Run',
            'description' => '10K Run',
            'event_date' => '2027-05-30',
            'price' => 325000,
            'quota' => 3,
            'sold' => 0,
            'status' => 'active',
        ]);

        return [$cat5k, $cat10k];
    }

    public function test_user_creation_hashes_password(): void
    {
        $user = User::create([
            'name' => 'Budi Santoso',
            'email' => 'budi@example.com',
            'password' => 'secret12345',
            'phone' => '081234567890',
            'role' => 'customer',
        ]);

        $this->assertNotEquals('secret12345', $user->password);
        $this->assertTrue(Hash::check('secret12345', $user->password));
        $this->assertDatabaseHas('users', [
            'email' => 'budi@example.com',
            'role' => 'customer',
        ]);
    }

    public function test_multi_category_order_participants_payment_and_relationships(): void
    {
        [$cat5k, $cat10k] = $this->createRunCategories();

        $buyer = User::create([
            'name' => 'Nadya Pembeli',
            'email' => 'nadya@example.com',
            'password' => 'password123',
            'phone' => '081200001111',
        ]);

        $order = DB::transaction(function () use ($buyer, $cat5k, $cat10k) {
            $locked5k = TicketCategory::whereKey($cat5k->id)->lockForUpdate()->first();
            $locked10k = TicketCategory::whereKey($cat10k->id)->lockForUpdate()->first();

            $qty5k = 2;
            $qty10k = 1;

            $sub5k = $locked5k->price * $qty5k;
            $sub10k = $locked10k->price * $qty10k;

            $locked5k->increment('sold', $qty5k);
            $locked10k->increment('sold', $qty10k);

            $order = Order::create([
                'user_id' => $buyer->id,
                'order_code' => 'ORD-2027-0001',
                'admin_fee' => 5000,
                'total_amount' => $sub5k + $sub10k + 5000,
                'status' => 'pending',
                'expires_at' => now()->addMinutes(15),
            ]);

            $item5k = OrderItem::create([
                'order_id' => $order->id,
                'ticket_category_id' => $locked5k->id,
                'quantity' => $qty5k,
                'unit_price' => $locked5k->price,
                'subtotal' => $sub5k,
            ]);

            $item10k = OrderItem::create([
                'order_id' => $order->id,
                'ticket_category_id' => $locked10k->id,
                'quantity' => $qty10k,
                'unit_price' => $locked10k->price,
                'subtotal' => $sub10k,
            ]);

            Participant::create([
                'order_id' => $order->id,
                'order_item_id' => $item5k->id,
                'full_name' => 'Peserta Satu 5K',
                'email' => 'p1@example.com',
                'phone' => '081211110001',
                'gender' => 'male',
                'date_of_birth' => '1998-04-12',
                'identity_number' => '3374011204980001',
                'jersey_size' => 'M',
                'emergency_contact' => '081300001111',
            ]);

            Participant::create([
                'order_id' => $order->id,
                'order_item_id' => $item5k->id,
                'full_name' => 'Peserta Dua 5K',
                'email' => 'p2@example.com',
                'phone' => '081211110002',
                'gender' => 'female',
                'date_of_birth' => '1999-08-20',
                'identity_number' => null,
                'jersey_size' => 'S',
                'emergency_contact' => '081300001112',
            ]);

            Participant::create([
                'order_id' => $order->id,
                'order_item_id' => $item10k->id,
                'full_name' => 'Peserta Tiga 10K',
                'email' => 'p3@example.com',
                'phone' => '081211110003',
                'gender' => 'male',
                'date_of_birth' => '1995-01-10',
                'identity_number' => '3374011001950002',
                'jersey_size' => 'L',
                'emergency_contact' => '081300001113',
            ]);

            Payment::create([
                'order_id' => $order->id,
                'payment_method' => 'qris',
                'payment_reference' => 'QRIS-REF-001',
                'midtrans_order_id' => 'MID-' . $order->order_code . '-1',
                'transaction_id' => 'tx-mid-999001',
                'transaction_status' => 'pending',
                'payment_type' => 'qris',
                'gross_amount' => $order->total_amount,
                'fraud_status' => 'accept',
                'paid_at' => null,
            ]);

            return $order;
        });

        $cat5k->update(['price' => 299000]);

        $order->refresh();
        $this->assertCount(1, $buyer->orders);
        $this->assertCount(2, $order->orderItems);
        $this->assertCount(3, $order->participants);
        $this->assertCount(1, $order->payments);
        $this->assertEquals('245000.00', $order->orderItems->firstWhere('ticket_category_id', $cat5k->id)->unit_price);
        $this->assertEquals(2, $cat5k->fresh()->sold);
        $this->assertEquals(1, $cat10k->fresh()->sold);
    }

    public function test_prevents_purchasing_beyond_available_quota(): void
    {
        [$cat5k] = $this->createRunCategories();
        $cat5k->update(['sold' => 4]);

        $this->expectException(RuntimeException::class);
        $this->expectExceptionMessage('Kuota kategori tiket tidak mencukupi.');

        DB::transaction(function () use ($cat5k) {
            $locked = TicketCategory::whereKey($cat5k->id)->lockForUpdate()->first();
            $requestedQty = 2;

            if ($locked->availableQuota() < $requestedQty) {
                throw new RuntimeException('Kuota kategori tiket tidak mencukupi.');
            }

            $locked->increment('sold', $requestedQty);
        });

        $this->assertEquals(4, $cat5k->fresh()->sold);
    }

    public function test_prevents_duplicate_ticket_issuance_on_repeated_webhook_and_db_constraint(): void
    {
        [$cat5k] = $this->createRunCategories();

        $user = User::create([
            'name' => 'Rina',
            'email' => 'rina@example.com',
            'password' => 'password123',
            'phone' => '081299998888',
        ]);

        $order = Order::create([
            'user_id' => $user->id,
            'order_code' => 'ORD-2027-0002',
            'admin_fee' => 5000,
            'total_amount' => 250000,
            'status' => 'pending',
        ]);

        $item = OrderItem::create([
            'order_id' => $order->id,
            'ticket_category_id' => $cat5k->id,
            'quantity' => 1,
            'unit_price' => 245000,
            'subtotal' => 245000,
        ]);

        $participant = Participant::create([
            'order_id' => $order->id,
            'order_item_id' => $item->id,
            'full_name' => 'Rina Runner',
            'email' => 'rina@example.com',
            'phone' => '081299998888',
            'gender' => 'female',
            'date_of_birth' => '2000-02-14',
            'jersey_size' => 'S',
            'emergency_contact' => '081399998888',
        ]);

        $issueTicketsIdempotently = function () use ($order) {
            DB::transaction(function () use ($order) {
                $lockedOrder = Order::whereKey($order->id)->lockForUpdate()->first();
                if ($lockedOrder->status === 'paid') {
                    return;
                }

                $lockedOrder->update(['status' => 'paid']);

                foreach ($lockedOrder->participants as $p) {
                    Ticket::firstOrCreate(
                        ['participant_id' => $p->id],
                        [
                            'ticket_code' => 'TCK-' . Str::upper(Str::random(8)),
                            'qr_code' => 'QR-' . Str::uuid(),
                            'bib_number' => '5K-0001',
                            'status' => 'active',
                        ]
                    );
                }
            });
        };

        $issueTicketsIdempotently();
        $issueTicketsIdempotently();

        $this->assertEquals(1, Ticket::where('participant_id', $participant->id)->count());
        $this->assertNotNull($participant->fresh()->ticket);

        $this->expectException(QueryException::class);
        Ticket::create([
            'participant_id' => $participant->id,
            'ticket_code' => 'TCK-DUPLICATE',
            'qr_code' => 'QR-DUPLICATE',
            'status' => 'active',
        ]);
    }
}
