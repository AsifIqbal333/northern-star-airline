import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Flight } from '@/types/global';
import { trans } from 'laravel-translator';
import FlightCard from './flight-card';

interface PageProps {
    flight: Flight;
    className?: string;
}

export default function AdditionalDetails({ flight, className }: PageProps) {
    return (
        <div className={cn('border-theme rounded-lg border p-5', className)}>
            <FlightCard flight={flight} flightDetailBtn={false} className="rounded-none border-0 border-b shadow-none" />
            <div className="mt-5">
                <h3 className="mb-4 text-lg font-medium">{trans('website.seatInformation')}</h3>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                    <div className="flex flex-wrap gap-2 md:flex-col">
                        <div className="bg-seat-exit w-full rounded-md p-2 px-4 text-sm text-white md:max-w-64">{trans('website.exitSeat')}</div>
                        <div className="bg-seat-front w-full rounded-md p-2 px-4 text-sm md:max-w-64">{trans('website.frontSeat')}</div>
                        <div className="bg-seat-back w-full rounded-md p-2 px-4 text-sm md:max-w-64">{trans('website.backSeat')}</div>
                        <div className="bg-seat-not-available w-full rounded-md p-2 px-4 text-sm md:max-w-64">{trans('website.notAvailable')}</div>
                        <div className="bg-theme w-full rounded-md p-2 px-4 text-sm md:max-w-64">{trans('website.selected')}</div>
                        <div className="bg-seat-emergency-exit w-full rounded-md p-2 px-4 text-sm text-white md:max-w-64">
                            {trans('website.emergencyExit')}
                        </div>
                    </div>
                    <div className="w-full">
                        <img src="/images/c0b3b9be489095b02fa51feb192221d0.png" alt="Seat Map" className="w-full" />
                    </div>
                    <div className="rounded-md">
                        <div className="bg-theme-light w-full space-y-3 p-5">
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">{trans('website.exitSeat')}:</span>
                                <span className="text-sm">$470</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">{trans('website.frontSeat')}:</span>
                                <span className="text-sm">$450</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-sm font-medium">{trans('website.backSeat')}:</span>
                                <span className="text-sm">$440</span>
                            </div>
                        </div>

                        <div className="mt-5 flex items-end justify-end">
                            <Button variant={'theme'} className="h-9 cursor-pointer px-10">
                                {trans('website.continue')}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
