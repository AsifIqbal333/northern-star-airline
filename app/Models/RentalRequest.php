<?php

namespace App\Models;

use App\Traits\Uuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class RentalRequest extends Model
{
    use Uuid;

    protected $fillable = ['uuid', 'user_id', 'car_id', 'full_name', 'email', 'phone', 'identity_number', 'driving_license', 'driving_license_expiry', 'address', 'pick_up', 'drop_off', 'pick_up_time', 'drop_off_time', 'rental_purpose', 'need_driver', 'driver_language', 'identity_image', 'driving_license_image', 'avatar', 'feul_return_policy', 'feul_cost_responsible', 'extra_charges', 'info_correct'];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'driving_license_expiry' => 'date',
            'pick_up_time' => 'datetime',
            'drop_off_time' => 'datetime',
            'need_driver' => 'boolean',
            'extra_charges' => 'boolean',
            'info_correct' => 'boolean',
            'created_at' => 'datetime',
        ];
    }

    protected $with = ['car'];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function car(): BelongsTo
    {
        return $this->belongsTo(Car::class);
    }

    public function rental(): HasOne
    {
        return $this->hasOne(Rental::class);
    }
}
