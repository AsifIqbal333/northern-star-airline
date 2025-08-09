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
        Schema::create('promotions', function (Blueprint $table) {
            $table->id();
            $table->string('type'); // Enum type, e.g., 'percentage', 'amount'
            $table->json('name');
            $table->json('description')->nullable(); // Optional description
            $table->dateTime('start_date');
            $table->dateTime('end_date');
            $table->decimal('value', 10, 2); // Value of the promotion
            $table->boolean('active')->default(true); // Whether the promotion is active
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('promotions');
    }
};
