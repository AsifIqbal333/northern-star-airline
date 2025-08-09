import { FlightClassSVG } from '@/components/svgs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Hotel } from '@/types/global';
import { trans } from 'laravel-translator';
import { Clock } from 'lucide-react';

interface PageProps {
    hotel: Hotel;
    showPrice?: boolean;
    hotelDetailBtn?: boolean;
    className?: string;
    hotelContentClassName?: string;
}

export default function HotelCard({ hotel, hotelDetailBtn = true, className, hotelContentClassName, showPrice = true }: PageProps) {
    return (
        // rounded-lg border border-gray-200
        <>
            <Card className={cn('mx-auto w-full overflow-hidden border shadow-lg', className)}>
                {/* Main flight info card */}
                {/* p-4 sm:p-6 */}
                <CardContent className={hotelContentClassName}>
                    <div className="flex flex-col items-center gap-5 md:flex-row">
                        {/* Car image */}
                        <img src={hotel.images[0]} alt={hotel.name} className="h-36 w-full rounded md:w-48" />
                        {/* Car info */}
                        <div className="flex flex-1 flex-col items-center md:items-start">
                            <h3 className="text-lg font-bold">{hotel.name}</h3>
                            <p className="pt-0 pb-2 text-sm text-gray-500">{hotel.city}</p>
                            <p className="text-sm font-medium text-gray-800">06:55 - 12:30</p>
                            {/* Car meta info */}
                            <div className="mt-5 flex items-center justify-between gap-4 text-sm text-gray-600 md:justify-start">
                                <div className="flex items-center">
                                    <Clock size={16} className="mr-1" />
                                    <span className="ml-1">{hotel.nearestLandmark}</span>
                                </div>
                                <div className="flex items-center">
                                    <FlightClassSVG />
                                    <span className="ml-1">
                                        {trans('website.class')}: {hotel.class}
                                    </span>
                                </div>
                            </div>
                        </div>
                        {/* Price and recommendation */}
                        {showPrice && (
                            <div
                                className={cn(
                                    'flex w-full flex-wrap justify-center gap-4 sm:w-auto md:flex-col md:items-center',
                                    hotel.isRecommended && 'items-center justify-between',
                                )}
                            >
                                {hotel.isRecommended && (
                                    <Badge variant="outline" className="rounded-md bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                                        {trans('website.recommended')}
                                    </Badge>
                                )}
                                <div className="flex items-center gap-2 text-right">
                                    <div className="text-sm font-semibold text-gray-800">
                                        {trans('website.from')} {hotel.currency}
                                    </div>
                                    <div className="text-theme text-2xl font-semibold">{hotel.price}</div>
                                </div>
                                {hotelDetailBtn && (
                                    <Button variant="theme" className="w-full px-16 md:w-auto">
                                        {trans('website.select')}
                                    </Button>
                                )}
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>
        </>
    );
}

{
    /* Toggle button */
}
