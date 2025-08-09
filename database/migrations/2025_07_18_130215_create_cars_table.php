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
        Schema::create('cars', function (Blueprint $table) {
            $table->id();
            $table->uuid('uuid');
            $table->json('name');
            $table->json('description');
            $table->unsignedTinyInteger('number_of_seats');
            $table->unsignedTinyInteger('number_of_bags');
            $table->string('class_type'); // 'economy', 'luxury', 'suv', 'sedan', 'hatchback' etc
            $table->boolean('ac'); // true for AC, false for Non-AC
            $table->decimal('hourly_rate', 8, 2);
            $table->string('status')->default('available'); // 'available', 'unavailable', 'maintenance' etc
            $table->boolean('active')->default(true);
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('cars');
    }
};
