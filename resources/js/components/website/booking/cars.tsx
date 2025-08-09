import { cn } from '@/lib/utils';
import { Car } from '@/types/website';
import { trans } from 'laravel-translator';
import { useMemo, useState } from 'react';
import CarCard from './car-card';

interface PageProps {
    className?: string;
    cars: Car[];
}
const sortOptions = [
    { label: trans('website.recommended'), value: 'recommended' },
    { label: trans('website.lowestPrice'), value: 'lowestPrice' },
    { label: trans('website.highestPrice'), value: 'highestPrice' },
];

export default function Cars({ className, cars }: PageProps) {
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
        <div className={cn('space-y-4', className)}>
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
    );
}
