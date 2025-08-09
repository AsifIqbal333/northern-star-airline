<?php

use App\Enums\CarRentalStatus;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('rental_requests', function (Blueprint $table) {
            $table->id();

            $table->foreignId('user_id')->constrained('users')->cascadeOnDelete();
            $table->foreignId('car_id')->constrained('cars')->cascadeOnDelete();

            $table->string('full_name');
            $table->string('email');
            $table->string('phone');
            $table->string('identity_number');
            $table->string('driving_license');
            $table->date('driving_license_expiry');
            $table->string('address')->nullable();

            $table->string('pick_up');
            $table->string('drop_off');
            $table->dateTime('pick_up_time');
            $table->dateTime('drop_off_time');

            $table->string('rental_purpose');
            $table->boolean('need_driver');
            $table->string('driver_language')->nullable();

            $table->string('identity_image'); // Path to uploaded file
            $table->string('driving_license_image');
            $table->string('avatar');

            $table->string('feul_return_policy');
            $table->string('feul_cost_responsible');

            $table->boolean('extra_charges');
            $table->boolean('info_correct');

            $table->string('status')->default(CarRentalStatus::PENDING->value);

            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('rental_requests');
    }
};
