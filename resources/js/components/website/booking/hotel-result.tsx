import { cn } from '@/lib/utils';
import { Hotel } from '@/types/global';
import { trans } from 'laravel-translator';
import DateSelector from './date-selector';
import HotelQuery from './hotel-query';
import Hotels from './hotels';

interface PageProps {
    hotels: Hotel[];
    className?: string;
}
export default function HotelResults({ hotels, className }: PageProps) {
    return (
        <div className={cn('mb-10', className)}>
            <HotelQuery className="" />

            <div className="mx-auto mb-10 max-w-7xl px-3 lg:px-0">
                <div className="mb-4 flex items-center justify-between">
                    <p className="">
                        <span className="border-r border-gray-200 pr-2 font-medium">Mekelle (MQX)</span>
                        <span className="pl-2 text-sm text-gray-500">Friday, 23 Jan 2025</span>
                    </p>
                    <p className="">{trans('website.availableHotels')} (3)</p>
                </div>

                <DateSelector />

                <Hotels className="mt-10" hotels={hotels} />
            </div>
        </div>
    );
}
