<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class OrderShipping extends Model
{
    protected $fillable = ['order_id', 'address', 'city', 'state', 'zip_code', 'country'];

    public function order()
    {
        return $this->belongsTo(Order::class);
    }

    public function getFullAddressAttribute()
    {
        return "{$this->address}, {$this->city}, {$this->state}, {$this->zip_code}, {$this->country}";
    }

    public function getShortAddressAttribute()
    {
        return "{$this->address}, {$this->city}, {$this->state}";
    }
}
