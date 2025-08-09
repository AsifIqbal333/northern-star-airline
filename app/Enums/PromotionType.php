<?php

namespace App\Enums;

enum PromotionType: string
{
    case PERCENTAGE = "percentage";
    case AMOUNT = "amount";
    case COUPON = "coupon";
}
