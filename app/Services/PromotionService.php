<?php

namespace App\Services;

use App\Enums\PromotionType;
use App\Models\Promotion;

class PromotionService
{
    /**
     * Create a new class instance.
     */
    public function __construct()
    {
        //
    }

    public function getActivePromotion()
    {
        return Promotion::query()
            ->whereDate('start_date', '<=', now())
            ->whereDate('end_date', '>=', now())
            ->whereNot('type', PromotionType::COUPON->value)
            ->whereActive(true)
            ->first();
    }
}
