<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('rentals', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid');
            $table->foreignId('car_id')->constrained()->cascadeOnDelete();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->foreignId('rental_request_id')->constrained()->cascadeOnDelete();

            $table->dateTime('start_date');
            $table->dateTime('end_date');
            $table->string('pick_up');
            $table->string('drop_off');

            $table->decimal('hourly_rate', 8, 2);
            $table->integer('total_hours');
            $table->decimal('base_amount', 10, 2);
            $table->decimal('delay_charges', 10, 2)->default(0);
            $table->decimal('damage_charges', 10, 2)->default(0);
            $table->decimal('total_amount', 10, 2);

            $table->string('payment_status')->default('pending'); // pending, paid, failed (removed in next migrations)
            $table->string('stripe_payment_intent_id')->nullable(); // (removed in next migrations)
            $table->string('stripe_payment_link')->nullable();

            $table->string('status')->default('active'); // active, completed, cancelled
            $table->dateTime('actual_return_date')->nullable();
            $table->text('damage_notes')->nullable();

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('rentals');
    }
};
