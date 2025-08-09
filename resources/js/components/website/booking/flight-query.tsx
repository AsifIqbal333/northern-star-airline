import { RefreshSVG } from '@/components/svgs';
import { Button } from '@/components/ui/button';
import { useFlight } from '@/contexts/flight-context';
import { cn, formatDate } from '@/lib/utils';
import { Link } from '@inertiajs/react';
import { trans } from 'laravel-translator';

interface FlightQueryProps {
    className?: string;
}

export default function FlightQuery({ className }: FlightQueryProps) {
    const { flight } = useFlight();

    return (
        <div className={cn('mb-6 w-full bg-gray-100 p-3 px-5', className)}>
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                <div className="flex w-full items-center gap-3 lg:w-[38%]">
                    <div className="flex-1 rounded-lg bg-white p-2">
                        <p className="mb-1 text-xs text-gray-500">{trans('website.flightFrom')}</p>
                        <p className="text-sm">{flight.fromAirport}</p>
                    </div>
                    <RefreshSVG />
                    <div className="flex-1 rounded-lg bg-white p-2">
                        <p className="mb-1 text-xs text-gray-500">{trans('website.flightTo')}</p>
                        <p className="text-sm">{flight.toAirport}</p>
                    </div>
                </div>

                <div className="w-full rounded-lg bg-white p-2 lg:w-[27%]">
                    <p className="mb-1 text-xs text-gray-500">{trans('website.flightDeparture')}</p>
                    <p className="text-sm">{formatDate(flight.departure!, 'short')}</p>
                </div>

                <div className="w-full rounded-lg bg-white p-2 lg:w-[27%]">
                    <p className="mb-1 text-xs text-gray-500">{trans('website.flightReturn')}</p>
                    <p className="text-sm">{formatDate(flight.arrival!, 'short')}</p>
                </div>

                {/* <div className="mb-4 w-full rounded-lg bg-white p-2 lg:mb-0 lg:w-[18%]">
                    <p className="mb-1 text-xs text-gray-500">{trans('website.passengersClass')}</p>
                    <p className="text-sm">1 Passenger, Business Class</p>
                </div> */}
                <Link href={route('homepage')} className="w-full lg:w-[8%]">
                    <Button variant="theme" className="w-full">
                        {trans('website.editFlight')}
                    </Button>
                </Link>
            </div>
        </div>
    );
}
