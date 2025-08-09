<?php

namespace App\Models;

use App\Enums\PaymentStatus;
use App\Traits\TimeScopes;
use App\Traits\Uuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\MorphMany;

class Rental extends Model
{
    use Uuid, TimeScopes;

    protected $fillable = ['uuid', 'car_id', 'user_id', 'rental_request_id', 'start_date', 'end_date', 'pick_up', 'drop_off', 'hourly_rate', 'total_hours', 'base_amount', 'delay_charges', 'damage_charges', 'total_amount', 'payment_status', 'stripe_payment_intent_id', 'stripe_payment_link', 'status', 'actual_return_date', 'damage_notes', 'damage_images'];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'start_date' => 'datetime',
            'end_date' => 'datetime',
            'actual_return_date' => 'datetime',
            // 'hourly_rate' => 'decimal:2',
            // 'base_amount' => 'decimal:2',
            // 'delay_charges' => 'decimal:2',
            // 'damage_charges' => 'decimal:2',
            // 'total_amount' => 'decimal:2',
        ];
    }

    protected $with = ['car', 'user', 'attachments', 'transactions'];

    public function car(): BelongsTo
    {
        return $this->belongsTo(Car::class);
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function rentalRequest(): BelongsTo
    {
        return $this->belongsTo(RentalRequest::class);
    }

    /**
     * Get all of the rentals's attachment.
     */
    public function attachments(): MorphMany
    {
        return $this->morphMany(Attachment::class, 'attachmentable');
    }

    /**
     * Get all of the rentals's transactions.
     */
    public function transactions(): MorphMany
    {
        return $this->morphMany(Transaction::class, 'paymentable');
    }

    public function calculateDelayCharges(): float
    {
        if (!$this->actual_return_date || $this->actual_return_date <= $this->end_date) {
            return 0;
        }

        $delayHours = $this->end_date->diffInHours($this->actual_return_date);
        // Charge 1.5x hourly rate for delay
        return $delayHours * ($this->hourly_rate * 1.5);
    }

    public function updateTotalAmount(): void
    {
        $this->total_amount = $this->base_amount + $this->delay_charges + $this->damage_charges;
        $this->save();
    }

    public function getPaymentStatusAttribute()
    {
        $firstTransaction = $this->transactions()->first();
        return $firstTransaction ? $firstTransaction->status : PaymentStatus::PENDING->value;
    }
    public function getStripePaymentIntentIdAttribute()
    {
        $firstTransaction = $this->transactions()->first();
        return $firstTransaction?->identifier;
    }
}
