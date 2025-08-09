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
        Schema::create('airports', function (Blueprint $table) {
            $table->id();
            $table->string('reference_id')->nullable(); // id from aviation airport
            $table->string('name')->nullable();
            $table->string('iata_code')->unique();
            $table->string('icao_code')->nullable();
            $table->string('latitude')->nullable();
            $table->string('longitude')->nullable();
            $table->string('geoname_id')->nullable();
            $table->string('phone_number')->nullable();
            $table->string('country_name')->nullable();
            $table->string('country_iso2')->nullable();
            $table->string('city_iata_code')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('airports');
    }
};
