import { useFlight } from '@/contexts/flight-context';
import { cn, formatDate } from '@/lib/utils';
import { Flight } from '@/types/global';
import { trans } from 'laravel-translator';
import FlightCard from './flight-card';
import FlightQuery from './flight-query';

interface PageProps {
    flights: Flight[];
    className?: string;
}
export default function FlightsResult({ flights, className }: PageProps) {
    const { flight } = useFlight();

    return (
        <div className={cn('mb-10', className)}>
            <FlightQuery className="" />

            <div className="mx-auto mb-10 max-w-7xl px-3 lg:px-0">
                <div className="mb-4 flex items-center justify-between">
                    <p className="">
                        <span className="border-r border-gray-200 pr-2 font-medium">
                            {flight.fromAirport} {trans('website.flightTo')} {flight.toAirport}
                        </span>
                        <span className="pl-2 text-sm text-gray-500">{formatDate(new Date(), 'long')}</span>
                    </p>
                    <p className="">{trans('website.availableFlights')} (3)</p>
                </div>

                {/* <DateSelector /> */}

                {/* <Flights className="mt-10" flights={flights} /> */}
                <div className="mt-10 space-y-4">
                    {/* <SortFilter /> */}

                    {flights.map((flight) => (
                        <FlightCard key={flight.id} flight={flight} />
                    ))}
                </div>
            </div>
        </div>
    );
}
