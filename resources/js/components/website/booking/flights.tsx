import { cn } from '@/lib/utils';
import { Flight } from '@/types/global';
import FlightCard from './flight-card';
import SortFilter from './sort-filter';

interface PageProps {
    className?: string;
    flights: Flight[];
}
export default function Flights({ className, flights }: PageProps) {
    return (
        <div className={cn('space-y-4', className)}>
            <SortFilter />

            {flights.map((flight) => (
                <FlightCard key={flight.id} flight={flight} />
            ))}
        </div>
    );
}
