<?php

namespace App\Enums;

enum ShippingMethod: string
{
    case FREE = "free";
    case EXPRESS = "express";
    case PICKUP = "pickup";
}
