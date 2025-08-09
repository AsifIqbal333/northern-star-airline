import { FlightClassSVG } from '@/components/svgs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useCarRental } from '@/contexts/car-context';
import { cn } from '@/lib/utils';
import { Car } from '@/types/website';
import { trans } from 'laravel-translator';
import { Clock } from 'lucide-react';

interface CarCardProps {
    car: Car;
    showPrice?: boolean;
    carDetailBtn?: boolean;
    className?: string;
    cardContentClassName?: string;
}
export default function CarCard({ car, carDetailBtn = true, className, cardContentClassName, showPrice = true }: CarCardProps) {
    const { carRental, setStep, setCarRental, carRentalQuery } = useCarRental();
    const isSelected = car.id == carRental?.id;

    return (
        // rounded-lg border border-gray-200
        <>
            <Card className={cn('mx-auto w-full overflow-hidden border shadow-lg', className)}>
                {/* Main flight info card */}
                {/* p-4 sm:p-6 */}
                <CardContent className={cardContentClassName}>
                    <div className="flex flex-col items-center gap-5 md:flex-row">
                        {/* Car image */}
                        <div className="bg-theme flex h-40 w-full items-center justify-center rounded-md p-2 md:w-56">
                            <img src={car.thumbnail!} alt={car.name} className="rounded-full" />
                        </div>
                        {/* Car info */}
                        <div className="flex flex-1 flex-col items-center md:items-start">
                            <h3 className="text-lg font-bold">{car.name}</h3>
                            <p className="pt-0 pb-2 text-sm text-gray-500">
                                {trans('website.orSimilar')} {car.class_type}
                            </p>
                            <p className="text-sm font-medium text-gray-800">
                                {trans('website.pickUp')}: {carRentalQuery.pickUp}
                            </p>
                            {/* Car meta info */}
                            <div className="mt-5 flex items-center justify-between gap-4 text-sm text-gray-600 md:justify-start">
                                <div className="flex items-center">
                                    <Clock size={16} className="mr-1" />
                                    <span className="ml-1">
                                        {car.number_of_seats} {trans('website.seats')}
                                    </span>
                                </div>
                                <div className="flex items-center">
                                    <Clock size={16} className="mr-1" />
                                    <span className="ml-1">
                                        {car.number_of_bags} {trans('website.bags')}
                                    </span>
                                </div>
                                <div className="flex items-center">
                                    <FlightClassSVG />
                                    <span className="ml-1">
                                        {trans('website.class')}: {car.ac ? trans('website.ac') : trans('website.nonAc')}
                                    </span>
                                </div>
                            </div>
                        </div>
                        {/* Price and recommendation */}
                        {showPrice && (
                            <div
                                className={cn(
                                    'flex w-full flex-wrap justify-center gap-4 sm:w-auto md:flex-col md:items-center',
                                    car.recommended && 'items-center justify-between',
                                )}
                            >
                                {car.recommended && (
                                    <Badge variant="outline" className="rounded-md bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                                        {trans('website.recommended')}
                                    </Badge>
                                )}
                                <div className="flex items-center gap-2 text-right">
                                    <div className="text-sm font-semibold text-gray-800">
                                        {trans('website.from')} {trans('website.currencyCode')}
                                    </div>
                                    <div className="text-theme text-2xl font-semibold">
                                        {car.hourly_rate}/{trans('website.hr')}
                                    </div>
                                </div>
                                {carDetailBtn && (
                                    <Button
                                        variant={isSelected ? 'theme' : 'outline-theme'}
                                        className="w-full px-16 md:w-auto"
                                        onClick={() => {
                                            setCarRental(car);
                                            setStep('reserveYourSeat');
                                        }}
                                    >
                                        {isSelected ? trans('website.selected') : trans('website.select')}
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
