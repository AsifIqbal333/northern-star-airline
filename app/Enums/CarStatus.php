<?php

namespace App\Enums;

enum CarStatus: string
{
    case AVAILABLE = 'available';
    case UNAVAILABLE = 'unavailable';
    case MAINTENANCE = 'maintenance';
    case RENTED = 'rented';
}
