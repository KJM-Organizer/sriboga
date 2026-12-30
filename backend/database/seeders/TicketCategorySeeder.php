<?php

namespace Database\Seeders;

use App\Models\TicketCategory;
use Illuminate\Database\Seeder;

class TicketCategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            // Sriboga Run (Minggu, 30 Mei 2027)
            [
                'event_type' => 'run',
                'name' => '5K Fun & Community Run',
                'description' => 'Cocok untuk pelari pemula, keluarga, & komunitas. Flag-off 06.00 WIB di Klenteng Sam Poo Kong, Semarang Barat.',
                'event_date' => '2027-05-30',
                'entry_deadline' => null,
                'price' => 245000.00,
                'quota' => 1500,
                'sold' => 0,
                'status' => 'active',
                'editable_until' => '2027-05-20 23:59:59',
            ],
            [
                'event_type' => 'run',
                'name' => '10K Competitive Race Run',
                'description' => 'Kategori jarak jauh berhadiah Podium Men & Women. Flag-off 06.00 WIB di Klenteng Sam Poo Kong, Semarang Barat.',
                'event_date' => '2027-05-30',
                'entry_deadline' => null,
                'price' => 325000.00,
                'quota' => 1000,
                'sold' => 0,
                'status' => 'active',
                'editable_until' => '2027-05-20 23:59:59',
            ],
            // Sriboga Festival — Day 1 (Sabtu, 29 Mei 2027)
            [
                'event_type' => 'festival',
                'name' => 'Day 1 (Sabtu) — Early Entry',
                'description' => 'Tiket masuk Sriboga Festival hari Sabtu, wajib check-in sebelum pukul 16.00 WIB.',
                'event_date' => '2027-05-29',
                'entry_deadline' => '16:00:00',
                'price' => 25000.00,
                'quota' => 2000,
                'sold' => 0,
                'status' => 'active',
                'editable_until' => null,
            ],
            [
                'event_type' => 'festival',
                'name' => 'Day 1 (Sabtu) — Regular Entry',
                'description' => 'Tiket masuk Sriboga Festival hari Sabtu, berlaku bebas jam (10.00 – 22.00 WIB).',
                'event_date' => '2027-05-29',
                'entry_deadline' => null,
                'price' => 45000.00,
                'quota' => 3000,
                'sold' => 0,
                'status' => 'active',
                'editable_until' => null,
            ],
            // Sriboga Festival — Day 2 (Minggu, 30 Mei 2027)
            [
                'event_type' => 'festival',
                'name' => 'Day 2 (Minggu) — Early Entry',
                'description' => 'Tiket masuk Sriboga Festival hari Minggu, wajib check-in sebelum pukul 16.00 WIB.',
                'event_date' => '2027-05-30',
                'entry_deadline' => '16:00:00',
                'price' => 25000.00,
                'quota' => 2000,
                'sold' => 0,
                'status' => 'active',
                'editable_until' => null,
            ],
            [
                'event_type' => 'festival',
                'name' => 'Day 2 (Minggu) — Regular Entry',
                'description' => 'Tiket masuk Sriboga Festival hari Minggu, berlaku bebas jam (10.00 – 22.00 WIB).',
                'event_date' => '2027-05-30',
                'entry_deadline' => null,
                'price' => 45000.00,
                'quota' => 3000,
                'sold' => 0,
                'status' => 'active',
                'editable_until' => null,
            ],
        ];

        foreach ($categories as $category) {
            TicketCategory::updateOrCreate(
                ['name' => $category['name']],
                $category
            );
        }
    }
}
