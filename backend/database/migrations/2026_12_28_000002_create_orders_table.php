<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('orders', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained('users')->restrictOnDelete();
            $table->string('order_code', 50)->unique();
            $table->decimal('admin_fee', 12, 2)->unsigned()->default(0);
            $table->decimal('total_amount', 12, 2)->unsigned();
            $table->enum('status', ['pending', 'paid', 'expired', 'cancelled', 'refunded'])
                ->default('pending')
                ->index();
            $table->timestamp('expires_at')->nullable()->index();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('orders');
    }
};
