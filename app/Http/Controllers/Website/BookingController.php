<?php

namespace App\Http\Controllers\Website;

use App\Http\Controllers\Controller;
use App\Http\Resources\Website\AirportResource;
use App\Models\Airport;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BookingController extends Controller
{
    public function index()
    {
        $airports = Airport::orderBy('name')->get();

        return Inertia::render('website/booking/index', [
            'airports' => AirportResource::collection($airports),
        ]);
    }

}
