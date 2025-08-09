import { RefreshSVG } from '@/components/svgs';
import { Button } from '@/components/ui/button';
import { useCarRental } from '@/contexts/car-context';
import { cn, formatDate } from '@/lib/utils';
import { Link } from '@inertiajs/react';
import { trans } from 'laravel-translator';

interface PageProps {
    className?: string;
}

export default function CarQuery({ className }: PageProps) {
    const { carRentalQuery } = useCarRental();
    // http://airline.dev.com/booking/car-rentals?dropOff=Axum&dropOffDate=2025-08-14T19%3A00%3A00.000Z&pickUp=Mekelle&pickUpDate=2025-07-31T19%3A00%3A00.000Z

    return (
        <div className={cn('mb-6 w-full bg-gray-100 p-3 px-5', className)}>
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                <div className="flex w-full items-center gap-3 lg:w-[38%]">
                    <div className="flex-1 rounded-lg bg-white p-2">
                        <p className="mb-1 text-xs text-gray-500">{trans('website.pickUpLocation')}</p>
                        <p className="text-sm">{carRentalQuery.pickUp}</p>
                    </div>
                    <RefreshSVG />
                    <div className="flex-1 rounded-lg bg-white p-2">
                        <p className="mb-1 text-xs text-gray-500">{trans('website.dropOffLocation')}</p>
                        <p className="text-sm">{carRentalQuery.dropOff}</p>
                    </div>
                </div>

                <div className="w-full rounded-lg bg-white p-2 lg:w-[27%]">
                    <p className="mb-1 text-xs text-gray-500">{trans('website.pickUpDate')}</p>
                    <p className="text-sm">{formatDate(carRentalQuery.pickUpDate!, 'short')}</p>
                </div>

                <div className="w-full rounded-lg bg-white p-2 lg:w-[27%]">
                    <p className="mb-1 text-xs text-gray-500">{trans('website.dropOffDate')}</p>
                    <p className="text-sm">{formatDate(carRentalQuery.dropOffDate!, 'short')}</p>
                </div>

                {/* <div className="mb-4 w-full rounded-lg bg-white p-2 lg:mb-0 lg:w-[18%]">
                    <p className="mb-1 text-xs text-gray-500">{trans('website.total')}</p>
                    <p className="text-sm">
                        4 {trans('website.h')} : 45 {trans('website.mint')}
                    </p>
                </div> */}
                <Link href={route('homepage', { tab: 'car-rentals' })} className="w-full lg:w-[8%]">
                    <Button variant="theme" className="w-full">
                        {trans('website.editCar')}
                    </Button>
                </Link>
            </div>
        </div>
    );
}
