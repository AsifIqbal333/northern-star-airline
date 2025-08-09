<?php

namespace App\Enums;

enum CarRentalStatus: string
{
    case PENDING = "pending";
    case ACCEPTED = "accepted";
    case REJECTED = "rejected";
    case COMPLETED = "completed";
    case CANCELLED = "cancelled";
}
