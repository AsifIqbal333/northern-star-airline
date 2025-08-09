import { FlightClassSVG, RefundSVG } from '@/components/svgs';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useCarRental } from '@/contexts/car-context';
import { cn, formatDate, getDaysDifference } from '@/lib/utils';
import { Car } from '@/types/website';
import { trans } from 'laravel-translator';
import { AirVent, Car as CarIcon, Clock, Luggage as Suitcase } from 'lucide-react';
import { useState } from 'react';
import CarCard from './car-card';
import RentalCarRequestForm from './rental-car-request';

export default function ReserveCarSeat({ className }: { className?: string }) {
    const [openRequestForm, setopenRequestForm] = useState(false);
    const { carRental, setStep, carRentalQuery } = useCarRental();

    if (!carRental) {
        setStep('chooseCars');
        return <></>;
    }

    return (
        <>
            <div className={cn('border-theme rounded-lg border p-5', className)}>
                <CarCard
                    car={carRental as Car}
                    carDetailBtn={false}
                    className="rounded-none border-0 border-b pt-0 shadow-none"
                    cardContentClassName="px-0"
                />

                <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                    {/* Left side - Flight details */}
                    <div className="rounded-lg bg-white p-6 shadow-lg">
                        <h3 className="mb-4 text-lg font-semibold">{trans('website.destinationDetails')}</h3>

                        <div className="relative border-l-2 border-gray-300 pl-6">
                            {/* Departure details */}
                            <div className="relative mb-6">
                                <div className="absolute top-0 -left-[28px] h-2 w-2 rounded-full bg-gray-700"></div>
                                <div className="font-medium text-gray-800">{formatDate(carRentalQuery.pickUpDate!, 'short')}</div>
                                <div className="mt-1 font-medium">{carRentalQuery.pickUp}</div>
                                {/* <div className="text-sm text-gray-600">{car.pickUpPoint}</div> */}
                            </div>

                            {/* Duration indicator */}
                            <div className="mb-6 flex items-center border-y py-3 text-sm text-gray-500">
                                <Clock size={16} className="mr-2" />
                                {getDaysDifference(carRentalQuery.dropOffDate!, carRentalQuery.pickUpDate!) + ' ' + trans('website.days')}
                            </div>

                            {/* Arrival details */}
                            <div className="relative">
                                <div className="mt-1 font-medium">{carRentalQuery.dropOff}</div>
                                {/* <div className="text-sm text-gray-600">{car.dropOffPoint}</div> */}
                                <div className="font-medium text-gray-800">{formatDate(carRentalQuery.dropOffDate!, 'short')}</div>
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
                                        {trans('website.currencyCode')} {carRental.hourly_rate}/{trans('website.hr')}
                                    </div>
                                    {/* <div className="text-xs text-gray-500">{trans('website.priceFor1Passenger')}</div> */}
                                </div>
                            </div>

                            <div className="space-y-3 text-sm text-gray-700">
                                <div className="flex items-center">
                                    <CarIcon size={16} className="mr-3" />
                                    <span className="capitalize">{carRental.class_type}</span>
                                </div>
                                <div className="flex items-center">
                                    <Suitcase size={16} className="mr-3" />
                                    <span>
                                        {carRental.number_of_bags} {trans('website.bagAllowance')}
                                    </span>
                                </div>
                                <div className="flex items-center">
                                    <FlightClassSVG />
                                    <span className="pl-3">{carRental.number_of_seats} seats</span>
                                </div>
                                <div className="flex items-center">
                                    <AirVent size={16} className="mr-3" />
                                    <span>{carRental.ac ? trans('website.ac') : trans('website.nonAc')}</span>
                                </div>
                                <div className="flex items-center">
                                    <div className="mr-3 flex h-4 w-4 items-center justify-center">
                                        <RefundSVG />
                                    </div>
                                    <span>{trans('website.fullRefund')}</span>
                                </div>
                                {/* {car.hasWifi && (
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
                            )} */}
                            </div>

                            {!openRequestForm && (
                                <div className="flex items-center justify-end">
                                    <Button variant="theme" className="mt-4 cursor-pointer rounded-md" onClick={() => setopenRequestForm(true)}>
                                        {trans('website.submitRequest')}
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>

            {openRequestForm && <RentalCarRequestForm className={className} />}
        </>
    );
}
