<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            TicketCategorySeeder::class,
        ]);

        User::updateOrCreate(
            ['email' => 'gate@sriboga.co.id'],
            [
                'name' => 'Petugas Gate Sam Poo Kong',
                'phone' => '081200000001',
                'role' => 'gate_staff',
                'password' => Hash::make('gate-sriboga-2027'),
            ]
        );
    }
}
