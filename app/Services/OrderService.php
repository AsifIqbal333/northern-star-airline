<?php

namespace App\Services;

use App\Models\Order;
use Illuminate\Support\Str;

class OrderService
{
    public static function generateOrderNumber(): string
    {
        $date = now()->format('Ymd');
        $lastOrderId = Order::max('id') ?? 0;
        $nextId = $lastOrderId + 1;
        return 'ORD-' . $date . '-' . str_pad($nextId, 4, '0', STR_PAD_LEFT);
    }

    public static function generateTrackingNumber(): string
    {
        return 'TRK-' . strtoupper(Str::random(10));
    }
}
