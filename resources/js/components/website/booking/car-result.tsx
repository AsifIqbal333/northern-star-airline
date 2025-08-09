import { useCarRental } from '@/contexts/car-context';
import { cn, formatDate } from '@/lib/utils';
import { Car } from '@/types/website';
import { trans } from 'laravel-translator';
import { useMemo, useState } from 'react';
import CarCard from './car-card';
import CarQuery from './car-query';

interface PageProps {
    cars: Car[];
    className?: string;
}
const sortOptions = [
    { label: trans('website.recommended'), value: 'recommended' },
    { label: trans('website.lowestPrice'), value: 'lowestPrice' },
    { label: trans('website.highestPrice'), value: 'highestPrice' },
];

export default function CarResults({ cars, className }: PageProps) {
    const { carRentalQuery } = useCarRental();
    const [sort, setSort] = useState(sortOptions[0].value);

    const data = useMemo(() => {
        if (sort === 'recommended') {
            return cars.filter((car) => car.recommended);
        } else if (sort === 'lowestPrice') {
            return cars.sort((a, b) => a.hourly_rate - b.hourly_rate);
        } else {
            return cars.sort((a, b) => b.hourly_rate - a.hourly_rate);
        }
    }, [cars, sort]);

    return (
        <div className={cn('mb-10', className)}>
            <CarQuery className="" />

            <div className="mx-auto mb-10 max-w-7xl px-3 lg:px-0">
                <div className="mb-4 flex items-center justify-between">
                    <p className="">
                        <span className="border-r border-gray-200 pr-2 font-medium">
                            {carRentalQuery.pickUp} {trans('website.flightTo')} {carRentalQuery.dropOff}
                        </span>
                        <span className="pl-2 text-sm text-gray-500">{formatDate(new Date(), 'long')}</span>
                    </p>
                    <p className="">
                        {trans('website.availableCars')} ({cars.length})
                    </p>
                </div>

                {/* <DateSelector /> */}

                <div className="mt-10 space-y-4">
                    <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-800">{trans('website.sortBy')}:</span>
                        {sortOptions.map((item) => (
                            <button
                                key={item.value}
                                className={cn(
                                    'cursor-pointer rounded-sm border border-gray-200 px-3 py-1.5 text-sm',
                                    sort === item.value && 'border-theme bg-theme/10 text-theme',
                                )}
                                onClick={() => setSort(item.value)}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>

                    {data.map((car) => (
                        <CarCard key={car.id} car={car} />
                    ))}
                </div>
            </div>
        </div>
    );
}
