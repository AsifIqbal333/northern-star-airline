<?php

namespace App\Http\Controllers\Website;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
class SearchController extends Controller
{
    public function flights()
    {
        return Inertia::render('website/booking/flights');
    }

    public function hotels()
    {
        return Inertia::render('website/booking/hotels');
    }

    public function carRentals()
    {
        return Inertia::render('website/booking/car-rentals');
    }
}
