<?php

namespace App\Services;
use Illuminate\Support\Facades\Http;

class AviationStackService
{
    private $access_key;

    /**
     * Create a new class instance.
     */
    public function __construct()
    {
        $this->access_key = config('services.aviation_key');
    }

    public function getAirports($limit, $offset)
    {
        $response = Http::get("https://api.aviationstack.com/v1/airports", [
            'access_key' => $this->access_key,
            'limit' => $limit,
            'offset' => $offset,
        ]);

        return $response->json();
    }

    public function getFlights($limit = 100, $offset = 0, $from = null, $to = null, $date = null)
    {
        $query = [
            'access_key' => $this->access_key,
            'limit' => $limit,
            'offset' => $offset,
        ];
        if ($from) {
            $query['dep_iata'] = $from;
        }
        if ($to) {
            $query['arr_iata'] = $to;
        }
        if ($date) {
            $query['flight_date'] = $date;
        }

        $response = Http::get("https://api.aviationstack.com/v1/flights", $query);

        return $response->json();
    }

    public function getFlight($flightNumber)
    {
        $response = Http::get("https://aviationstack.com/api/1/flights/$flightNumber", [
            'access_key' => $this->access_key,
        ]);

        return $response->json();
    }

}
