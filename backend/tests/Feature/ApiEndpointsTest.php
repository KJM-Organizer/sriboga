<?php

namespace Tests\Feature;

use App\Models\Order;
use App\Models\OrderItem;
use App\Models\TicketCategory;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Hash;
use Tests\TestCase;

class ApiEndpointsTest extends TestCase
{
    use RefreshDatabase;

    public function test_quick_access_creates_user_and_checkout_simulate_persists_tickets(): void
    {
        $cat5k = TicketCategory::create([
            'event_type' => 'run',
            'name' => '5K Fun & Community Run',
            'event_date' => '2027-05-30',
            'price' => 245000,
            'quota' => 1500,
            'sold' => 0,
            'status' => 'active',
        ]);

        $authRes = $this->postJson('/api/auth/quick-access', [
            'name' => 'Adi Pratama',
            'email' => 'adi@example.com',
            'phone' => '081234567890',
        ]);
        $authRes->assertOk()->assertJsonPath('user.email', 'adi@example.com');
        $userId = $authRes->json('user.id');

        $checkoutRes = $this->postJson('/api/orders/checkout-simulate', [
            'user_id' => $userId,
            'payment_method' => 'qris',
            'items' => [
                ['ticket_category_id' => $cat5k->id, 'quantity' => 1],
            ],
            'participants' => [
                [
                    'ticket_category_id' => $cat5k->id,
                    'full_name' => 'Adi Pratama',
                    'email' => 'adi@example.com',
                    'phone' => '081234567890',
                    'gender' => 'male',
                    'date_of_birth' => '1998-05-10',
                    'identity_number' => null,
                    'jersey_size' => 'M',
                    'emergency_contact' => '081399998888',
                ],
            ],
        ]);

        $checkoutRes->assertCreated()
            ->assertJsonPath('total_amount', 250000)
            ->assertJsonCount(1, 'tickets');

        $this->assertDatabaseHas('orders', [
            'user_id' => $userId,
            'status' => 'paid',
            'admin_fee' => 5000,
            'total_amount' => 250000,
        ]);
        $this->assertDatabaseHas('tickets', ['status' => 'active']);
        $this->assertEquals(1, $cat5k->fresh()->sold);
    }

    public function test_unified_festival_entry_and_gate_scan_rules(): void
    {
        $staff = User::create([
            'name' => 'Staff Gate',
            'email' => 'gate@sriboga.co.id',
            'phone' => '081200000001',
            'role' => 'gate_staff',
            'password' => Hash::make('secret'),
        ]);

        $earlyDay1 = TicketCategory::create([
            'event_type' => 'festival',
            'name' => 'Day 1 (Sabtu) — Early Entry',
            'event_date' => '2027-05-29',
            'entry_deadline' => '16:00:00',
            'price' => 25000,
            'quota' => 2000,
            'sold' => 0,
            'status' => 'active',
        ]);

        $res = $this->postJson('/api/festival-entries', [
            'full_name' => 'Siti Aminah',
            'city' => 'Semarang',
            'phone' => '081288887777',
            'email' => 'siti@example.com',
            'ticket_category_id' => $earlyDay1->id,
            'payment_method' => 'QRIS Instant Pay',
        ]);

        $res->assertCreated()
            ->assertJsonPath('entry.fullName', 'Siti Aminah')
            ->assertJsonPath('entry.category.price', 25000);

        $ticketCode = $res->json('entry.uniqueId');

        // 1. Scan on wrong date (Sunday instead of Saturday) -> rejected
        $this->postJson('/api/gate/scan', [
            'staff_user_id' => $staff->id,
            'ticket_code' => $ticketCode,
            'scan_type' => 'gate_entry',
            'simulated_datetime' => '2027-05-30 11:00:00',
        ])->assertStatus(422)->assertJsonPath('result', 'wrong_date');

        // 2. Scan past 16:00 WIB on Saturday -> rejected (expired_early_entry)
        $this->postJson('/api/gate/scan', [
            'staff_user_id' => $staff->id,
            'ticket_code' => $ticketCode,
            'scan_type' => 'gate_entry',
            'simulated_datetime' => '2027-05-29 16:30:00',
        ])->assertStatus(422)->assertJsonPath('result', 'expired_early_entry');

        // 3. Scan before 16:00 WIB on Saturday -> valid & status becomes used
        $this->postJson('/api/gate/scan', [
            'staff_user_id' => $staff->id,
            'ticket_code' => $ticketCode,
            'scan_type' => 'gate_entry',
            'simulated_datetime' => '2027-05-29 13:15:00',
        ])->assertOk()->assertJsonPath('result', 'valid');

        $this->assertDatabaseHas('tickets', ['ticket_code' => $ticketCode, 'status' => 'used']);

        // 4. Re-scan same ticket -> rejected (already_used)
        $this->postJson('/api/gate/scan', [
            'staff_user_id' => $staff->id,
            'ticket_code' => $ticketCode,
            'scan_type' => 'gate_entry',
            'simulated_datetime' => '2027-05-29 13:20:00',
        ])->assertStatus(422)->assertJsonPath('result', 'already_used');
    }

    public function test_expire_pending_orders_releases_locked_quota(): void
    {
        $cat = TicketCategory::create([
            'event_type' => 'run',
            'name' => '10K Competitive Race Run',
            'event_date' => '2027-05-30',
            'price' => 325000,
            'quota' => 10,
            'sold' => 10,
            'status' => 'sold_out',
        ]);

        $user = User::create([
            'name' => 'Ghost Buyer',
            'email' => 'ghost@example.com',
            'password' => Hash::make('secret'),
        ]);

        $order = Order::create([
            'user_id' => $user->id,
            'order_code' => 'SRB-GHOST-01',
            'admin_fee' => 5000,
            'total_amount' => 655000,
            'status' => 'pending',
            'expires_at' => now()->subMinutes(5),
        ]);

        OrderItem::create([
            'order_id' => $order->id,
            'ticket_category_id' => $cat->id,
            'quantity' => 2,
            'unit_price' => 325000,
            'subtotal' => 650000,
        ]);

        $this->artisan('orders:expire-pending')->assertExitCode(0);

        $this->assertEquals('expired', $order->fresh()->status);
        $this->assertEquals(8, $cat->fresh()->sold);
        $this->assertEquals('active', $cat->fresh()->status);
    }
}
