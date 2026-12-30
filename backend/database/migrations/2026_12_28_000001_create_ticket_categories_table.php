<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('ticket_categories', function (Blueprint $table) {
            $table->id();
            $table->enum('event_type', ['run', 'festival'])->index();
            $table->string('name', 100);
            $table->text('description')->nullable();
            $table->date('event_date')->index();
            $table->time('entry_deadline')->nullable();
            $table->decimal('price', 12, 2)->unsigned();
            $table->unsignedInteger('quota');
            $table->unsignedInteger('sold')->default(0);
            $table->enum('status', ['active', 'inactive', 'sold_out'])->default('active')->index();
            $table->timestamp('editable_until')->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('ticket_categories');
    }
};
