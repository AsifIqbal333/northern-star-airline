import ImageGallery from '@/components/image-gallery';
import { FlightClassSVG, RefundSVG, ServingSVG, TrollySVG, WifiSVG } from '@/components/svgs';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Hotel } from '@/types/global';
import { trans } from 'laravel-translator';

interface PageProps {
    hotel: Hotel;
    className?: string;
}
export default function ReserveHotel({ hotel, className }: PageProps) {
    const images = hotel.images.map((image, index) => ({
        src: image,
        alt: hotel.name,
        featured: index === 0,
    }));

    return (
        <Card className={cn('border-0 shadow', className)}>
            <CardContent>
                {/* gallery */}
                <ImageGallery images={images} />

                <div className="mt-5 flex flex-col gap-2">
                    <div className="flex flex-col items-center justify-between gap-2 md:flex-row md:gap-0">
                        <h3 className="text-lg font-semibold md:text-xl">{hotel.name}</h3>
                        <div className="text-sm font-semibold text-gray-800">
                            {trans('website.from')} {hotel.currency} {hotel.price}
                        </div>
                    </div>
                    <p className="text-sm text-gray-500">{hotel.address}</p>
                    <p className="text-sm font-medium text-gray-800">06:55 - 12:30</p>

                    {/* amenities */}
                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded bg-gray-300 p-2 py-3">
                        <div className="flex items-center gap-2">
                            <TrollySVG />
                            <span className="text-sm font-medium text-gray-800">Free Site Parking</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <FlightClassSVG />
                            <span className="text-sm font-medium text-gray-800">2 Beds</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <ServingSVG />
                            <span className="text-sm font-medium text-gray-800">Room Services</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <RefundSVG />
                            <span className="text-sm font-medium text-gray-800">Full refund</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <WifiSVG />
                            <span className="text-sm font-medium text-gray-800">WiFi available</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <WifiSVG />
                            <span className="text-sm font-medium text-gray-800">Air Conditioner</span>
                        </div>
                    </div>

                    {/* description */}
                    <div className="prose mt-4 max-w-full" dangerouslySetInnerHTML={{ __html: hotel.description }} />
                </div>

                <div className="mt-5 flex items-center justify-end">
                    <Button variant="theme" className="mt-4 cursor-pointer rounded-md">
                        {trans('website.processToPayment')}
                    </Button>
                </div>

                {/* description */}
            </CardContent>
        </Card>
    );
}
