<?php

namespace App\Models;

use App\Traits\Uuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\MorphMany;
use Spatie\Translatable\HasTranslations;

class Car extends Model
{
    use Uuid, HasTranslations;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = ['uuid', 'name', 'description', 'number_of_seats', 'number_of_bags', 'class_type', 'ac', 'hourly_rate', 'status', 'active', 'recommended'];

    public $translatable = ['name', 'description'];

    protected $with = ['images'];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            // 'number_of_seats' => 'numeric',
            // 'number_of_bags' => 'numeric',
            'ac' => 'boolean',
            'active' => 'boolean',
            'recommended' => 'boolean',
        ];
    }

    /**
     * Get all of the place's images.
     */
    public function images(): MorphMany
    {
        return $this->morphMany(Attachment::class, 'attachmentable');
    }

    public function getThumbnailImageAttribute()
    {
        $thumbnail = $this->images()->first();
        return $thumbnail ? $thumbnail->file_path : '';
    }

    public function rentals(): HasMany
    {
        return $this->hasMany(Rental::class);
    }

    public function rentalRequests(): HasMany
    {
        return $this->hasMany(RentalRequest::class);
    }

    public function isAvailable($startDate, $endDate): bool
    {
        return !$this->rentals()
            ->where('status', 'active')
            ->where(function ($query) use ($startDate, $endDate) {
                $query->whereBetween('start_date', [$startDate, $endDate])
                    ->orWhereBetween('end_date', [$startDate, $endDate])
                    ->orWhere(function ($q) use ($startDate, $endDate) {
                        $q->where('start_date', '<=', $startDate)
                            ->where('end_date', '>=', $endDate);
                    });
            })
            ->exists();
    }
}
