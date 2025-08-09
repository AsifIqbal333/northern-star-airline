<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Airport extends Model
{
    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = ['reference_id', 'name', 'iata_code', 'icao_code', 'latitude', 'longitude', 'geoname_id', 'phone_number', 'country_name', 'country_iso2', 'city_iata_code'];
}
