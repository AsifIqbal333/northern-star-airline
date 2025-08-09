<?php

namespace App\Enums;

enum ArticleType: string
{
    case INVESTMENT = "investment";
    case COMMUNICATIONS = "shareholder-communication";
    case NEWS = "news";
    case EVENT = "event";
}
