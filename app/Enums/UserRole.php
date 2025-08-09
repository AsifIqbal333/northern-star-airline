<?php

namespace App\Enums;

enum UserRole: int
{
    case ADMIN = 1;
    case VENDOR = 2;
    case CORPORATE = 3;
    case WAKAMILE = 4;
    case USER = 5;
}
