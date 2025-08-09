<?php

namespace App\Http\Resources\Website;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class AirportResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'reference_id' => $this->reference_id,
            'name' => $this->name,
            'iata_code' => $this->iata_code,
            'icao_code' => $this->icao_code,
            'latitude' => $this->latitude,
            'longitude' => $this->longitude,
            'geoname_id' => $this->geoname_id,
            'phone_number' => $this->phone_number,
            'country_iso2' => $this->country_iso2,
            'country_name' => $this->country_name,
            'city_iata_code' => $this->city_iata_code,
        ];
    }
}
