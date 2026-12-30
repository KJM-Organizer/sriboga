<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('payments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('order_id')->constrained('orders')->restrictOnDelete();
            $table->string('payment_method', 50)->nullable();
            $table->string('payment_reference', 100)->nullable();
            $table->string('midtrans_order_id', 100)->unique();
            $table->string('transaction_id', 100)->nullable()->index();
            $table->string('transaction_status', 50)->index();
            $table->string('payment_type', 50)->nullable();
            $table->decimal('gross_amount', 12, 2)->unsigned();
            $table->string('fraud_status', 50)->nullable();
            $table->timestamp('paid_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payments');
    }
};
