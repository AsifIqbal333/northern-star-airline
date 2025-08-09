<?php

namespace App\Http\Controllers\Website;

use App\Http\Controllers\Controller;
use App\Http\Resources\Website\AirportResource;
use App\Models\Airport;
use Illuminate\Http\Request;
use Inertia\Inertia;

class WebsiteController extends Controller
{
    /**
     * Handle the incoming request.
     */
    public function homepage()
    {
        $airports = Airport::orderBy('name')->get();

        return Inertia::render('website/homepage', [
            'airports' => AirportResource::collection($airports),
        ]);
    }

    public function aboutTigari()
    {
        return Inertia::render('website/about-tigari');
    }

    public function corporate()
    {
        return Inertia::render('website/corporate');
    }

    public function support()
    {
        return Inertia::render('website/support', ['faqs' => faqs()]);
    }
}
