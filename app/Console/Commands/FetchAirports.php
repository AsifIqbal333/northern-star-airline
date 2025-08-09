<?php

namespace App\Console\Commands;

use App\Models\Airport;
use App\Services\AviationStackService;
use Illuminate\Console\Command;

class FetchAirports extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'airports:fetch';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'This command will retrieve all airports from the aviation api and save to database.';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $service = new AviationStackService();

        $this->info('Fetching airports from aviation api...');
        $limit = 100;
        $offset = 0;
        $pages = 1; // Set to 0 to fetch all pages, or set a specific number like 5

        $pageCount = 0;
        $total = null;

        do {
            $result = $service->getAirports($limit, $offset);

            if (isset($result['data'])) {
                foreach ($result['data'] as $airport) {
                    // Save airport to database
                    Airport::updateOrCreate(
                        ['iata_code' => $airport['iata_code']],
                        [
                            'reference_id' => $airport['id'],
                            'name' => $airport['airport_name'],
                            // 'iata_code' => $airport['iata_code'],
                            'icao_code' => $airport['icao_code'],
                            'latitude' => $airport['latitude'],
                            'longitude' => $airport['longitude'],
                            'geoname_id' => $airport['geoname_id'],
                            'phone_number' => $airport['phone_number'],
                            'country_name' => $airport['country_name'],
                            'country_iso2' => $airport['country_iso2'],
                            'city_iata_code' => $airport['city_iata_code'],
                        ]
                    );
                }
            }

            // Get total if not already set
            if ($total === null && isset($result['pagination']['total'])) {
                $total = $result['pagination']['total'];
            }

            $offset += $limit;
            $pageCount++;

            // Stop if pages is set and reached
            if ($pages > 0 && $pageCount >= $pages) {
                break;
            }

        } while ($pages === 0 && $offset < $total);

        $this->info('Airports fetched successfully.');
    }
}
