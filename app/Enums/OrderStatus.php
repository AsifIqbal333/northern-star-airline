<?php

namespace App\Enums;

enum OrderStatus: string
{
    case PENDING = "pending";
    case PROCESSING = "processing";
    case DISPATCHED = "dispatched";
    case SHIPPED = "shipped";
    case DELIVERED = "delivered";
    case COMPLETED = "completed";
    case CANCELLED = "cancelled";
}
