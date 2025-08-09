import { cn } from '@/lib/utils';
import { Hotel } from '@/types/global';
import HotelCard from './hotel-card';
import SortFilter from './sort-filter';

interface PageProps {
    className?: string;
    hotels: Hotel[];
}
export default function Hotels({ className, hotels }: PageProps) {
    return (
        <div className={cn('space-y-4', className)}>
            <SortFilter />

            {hotels.map((hotel) => (
                <HotelCard key={hotel.id} hotel={hotel} />
            ))}
        </div>
    );
}
