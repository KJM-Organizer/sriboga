<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('tickets', function (Blueprint $table) {
            $table->id();
            $table->foreignId('participant_id')->unique()->constrained('participants')->restrictOnDelete();
            $table->string('ticket_code', 60)->unique();
            $table->string('qr_code', 255)->unique();
            $table->string('bib_number', 20)->nullable()->unique();
            $table->enum('status', ['active', 'used', 'cancelled'])->default('active')->index();
            $table->timestamp('rpc_claimed_at')->nullable();
            $table->timestamp('checked_in_at')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('tickets');
    }
};
