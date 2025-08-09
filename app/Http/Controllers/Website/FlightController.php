<?php

namespace App\Http\Controllers\Website;

use App\Http\Controllers\Controller;
use App\Http\Resources\Website\AirportResource;
use App\Models\Airport;
use App\Services\AviationStackService;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Inertia\Inertia;

class FlightController extends Controller
{
    public function index(Request $request, AviationStackService $service)
    {
        // check to verify all inputs are there with no empty value, if yes return back
        if ($request->tripType == '' || $request->from == '' || $request->to == '' || $request->departure == '' || $request->arrival == '') {
            return back()->with('error', 'All fields are required');
        }
        $fromAirport = Airport::where('iata_code', $request->from)->firstOrFail();
        $toAirport = Airport::where('iata_code', $request->to)->firstOrFail();
        $airports = Airport::orderBy('name')->get();

        // $flights = cache()->remember('flights', 3600, fn() => $service->getFlights(10, 0, $fromAirport->iata_code, $toAirport->iata_code, Carbon::parse($request->departure)->format('Y-m-d')));

        // dd($service->getAirports(10, 0));
        // dd($service->getFlights(10, 0, $fromAirport->iata_code, $toAirport->iata_code, Carbon::parse($request->departure)->format('Y-m-d')));

        return Inertia::render('website/booking/flights', [
            'tripType' => $request->tripType,
            'from' => $request->from,
            'to' => $request->to,
            'fromAirport' => $fromAirport->name . ' (' . $fromAirport->iata_code . ')',
            'toAirport' => $toAirport->name . ' (' . $toAirport->iata_code . ')',
            'departure' => $request->departure,
            'arrival' => $request->arrival,
            'airports' => AirportResource::collection($airports)
        ]);
    }
}
