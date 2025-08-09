<?php

namespace App\Enums;

enum CarClassType: string
{
    case ECONOMY = 'economy';
    case COMPACT = 'compact';
    case MIDSIZE = 'midsize';
    case FULLSIZE = 'fullsize';
    case LUXURY = 'luxury';
    case SUV = 'suv';
    case CROSSOVER = 'crossover';
    case VAN = 'van';
    case SPORTS = 'sports';
    case CONVERTIBLE = 'convertible';
    case PICKUP = 'pickup';
    case ELECTRIC = 'electric';
    case HYBRID = 'hybrid';
}
