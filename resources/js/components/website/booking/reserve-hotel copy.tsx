import { FlightClassSVG, RefundSVG } from '@/components/svgs';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Hotel } from '@/types/global';
import { trans } from 'laravel-translator';
import { AirVent, Clock, Luggage as Suitcase, Wifi } from 'lucide-react';
import HotelCard from './hotel-card';

interface PageProps {
    hotel: Hotel;
    className?: string;
}
export default function ReserveHotel({ hotel, className }: PageProps) {
    return (
        <div className={cn('border-theme rounded-lg border p-5', className)}>
            <HotelCard
                hotel={hotel}
                hotelDetailBtn={false}
                className="rounded-none border-0 border-b pt-0 shadow-none"
                hotelContentClassName="px-0"
            />

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                {/* Left side - Flight details */}
                <div className="rounded-lg bg-white p-6 shadow-lg">
                    <h3 className="mb-4 text-lg font-semibold">{trans('website.destinationDetails')}</h3>

                    <div className="relative border-l-2 border-gray-300 pl-6">
                        {/* Departure details */}
                        <div className="relative mb-6">
                            <div className="absolute top-0 -left-[28px] h-2 w-2 rounded-full bg-gray-700"></div>
                            <div className="font-medium text-gray-800">{car.pickUpDate}</div>
                            <div className="mt-1 font-medium">{car.pickupLocation}</div>
                            <div className="text-sm text-gray-600">{car.pickUpPoint}</div>
                        </div>

                        {/* Duration indicator */}
                        <div className="mb-6 flex items-center border-y py-3 text-sm text-gray-500">
                            <Clock size={16} className="mr-2" />
                            {car.duration}
                        </div>

                        {/* Arrival details */}
                        <div className="relative">
                            <div className="mt-1 font-medium">{car.dropOffLocation}</div>
                            <div className="text-sm text-gray-600">{car.dropOffPoint}</div>
                            <div className="font-medium text-gray-800">{car.dropOffDate}</div>
                            <div className="absolute bottom-0 -left-[28px] h-2 w-2 rounded-full bg-gray-700"></div>
                        </div>
                    </div>
                </div>

                {/* Right side - Fare details */}
                <Card className="rounded-lg border-0 shadow-lg">
                    <CardContent>
                        <div className="mb-4 flex justify-between">
                            <h3 className="text-lg font-semibold">{trans('website.otherDetails')}</h3>
                            <div className="text-right">
                                <div className="text-xl font-bold text-amber-500">
                                    {car.currency} {car.price}
                                </div>
                                <div className="text-xs text-gray-500">{trans('website.priceFor1Passenger')}</div>
                            </div>
                        </div>

                        <div className="space-y-3 text-sm text-gray-700">
                            <div className="flex items-center">
                                <Suitcase size={16} className="mr-3" />
                                <span>
                                    {car.bagAllowed} {trans('website.bagAllowance')}
                                </span>
                            </div>
                            <div className="flex items-center">
                                <FlightClassSVG />
                                <span className="pl-3">{car.seats} seats</span>
                            </div>
                            <div className="flex items-center">
                                <AirVent size={16} className="mr-3" />
                                <span>{car.class}</span>
                            </div>
                            {car.hasFullRefund && (
                                <div className="flex items-center">
                                    <div className="mr-3 flex h-4 w-4 items-center justify-center">
                                        <RefundSVG />
                                    </div>
                                    <span>{trans('website.fullRefund')}</span>
                                </div>
                            )}
                            {car.hasWifi && (
                                <div className="flex items-center">
                                    <Wifi size={16} className="mr-3" />
                                    <span>{trans('website.wifiAvailable')}</span>
                                </div>
                            )}
                            {car.hasTaxes && (
                                <div className="flex items-center">
                                    <Wifi size={16} className="mr-3" />
                                    <span>{trans('website.wifiAvailable')}</span>
                                </div>
                            )}
                        </div>

                        <div className="flex items-center justify-end">
                            <Button variant="theme" className="mt-4 cursor-pointer rounded-md">
                                {trans('website.processToPayment')}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
