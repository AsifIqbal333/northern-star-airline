<?php

namespace App\Models;

use App\Traits\TimeScopes;
use App\Traits\Uuid;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\Relations\MorphOne;

class Order extends Model
{
    use Uuid, TimeScopes;

    protected $fillable = ['uuid', 'user_id', 'number', 'tracking_number', 'total_price', 'status', 'payment_method', 'payment_identifier', 'shipping_method'];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }

    public function products(): HasMany
    {
        return $this->hasMany(OrderProduct::class);
    }

    public function shipping(): HasOne
    {
        return $this->hasOne(OrderShipping::class);
    }

    public function billing(): HasOne
    {
        return $this->hasOne(OrderBilling::class);
    }

    public function promotions(): HasMany
    {
        return $this->hasMany(OrderPromotion::class);
    }

    public function logs(): HasMany
    {
        return $this->hasMany(OrderLog::class);
    }

    /**
     * Get all of the order's transaction.
     */
    public function transaction(): MorphOne
    {
        return $this->morphOne(Transaction::class, 'paymentable');
    }

    // public function shippingAddress(): HasOne
    // {
    //     return $this->hasOne(OrderShipping::class);
    // }

    // public function billingAddress(): HasOne
    // {
    //     return $this->hasOne(OrderBilling::class);
    // }

}
