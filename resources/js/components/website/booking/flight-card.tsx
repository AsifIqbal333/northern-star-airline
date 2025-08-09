import { FlightClassSVG, RefundSVG } from '@/components/svgs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { Flight } from '@/types/global';
import { trans } from 'laravel-translator';
import { ChevronDown, ChevronUp, Clock, Luggage as Suitcase, Utensils, Wifi } from 'lucide-react';
import { useState } from 'react';

interface FlightCardProps {
    flight: Flight;
    flightDetailBtn?: boolean;
    className?: string;
}
export default function FlightCard({ flight, flightDetailBtn = true, className }: FlightCardProps) {
    const [detailsOpen, setDetailsOpen] = useState(false);
    // const [selectedClass, setSelectedClass] = useState(flight.class.toLowerCase());

    return (
        // rounded-lg border border-gray-200
        <>
            <Card className={cn('mx-auto w-full overflow-hidden border shadow-lg', className)}>
                {/* Main flight info card */}
                <CardContent className="p-4 sm:p-6">
                    <div className="space-y-4 sm:flex sm:flex-row sm:items-center sm:gap-4 sm:space-y-0">
                        {/* Flight route info */}
                        <div className="flex flex-1 items-center justify-between gap-2">
                            {/* Departure */}
                            <div className="flex flex-col items-start">
                                <span className="font-semibold text-gray-800">{flight.departure}</span>
                                <span className="text-sm text-gray-600">{flight.departureCity}</span>
                                <span className="font-medium text-gray-800">{flight.departureTime}</span>
                            </div>

                            {/* Flight path */}
                            <div className="mx-2 flex flex-1 flex-col items-center justify-center sm:mx-6">
                                <div className="relative flex w-full flex-col items-center">
                                    <span className="absolute -top-4 text-xs font-medium whitespace-nowrap text-amber-500">
                                        {flight.stops} {trans('website.stop')}
                                    </span>
                                    <div className="my-1 flex w-full items-center">
                                        <div className="h-2 w-2 min-w-2 rounded-full border border-gray-300"></div>
                                        <div className="h-px min-w-8 flex-grow bg-gray-300"></div>
                                        <div className="h-2 w-2 min-w-2 rounded-full border border-gray-300"></div>
                                        <div className="h-px min-w-8 flex-grow bg-gray-300"></div>
                                        <div className="h-2 w-2 min-w-2 rounded-full border border-gray-300"></div>
                                    </div>
                                </div>
                            </div>

                            {/* Arrival */}
                            <div className="flex flex-col items-end">
                                <span className="font-semibold text-gray-800">{flight.arrival}</span>
                                <span className="text-sm text-gray-600">{flight.arrivalCity}</span>
                                <span className="font-medium text-gray-800">{flight.arrivalTime}</span>
                            </div>
                        </div>

                        {/* Price and recommendation */}
                        <div
                            className={cn(
                                'flex w-full justify-center gap-2 sm:w-auto md:flex-col md:items-end',
                                flight.isRecommended && 'items-center justify-between',
                            )}
                        >
                            {flight.isRecommended && (
                                <Badge variant="outline" className="rounded-md bg-blue-50 px-3 py-1 text-sm font-medium text-blue-700">
                                    {trans('website.recommended')}
                                </Badge>
                            )}
                            <div className="flex items-center gap-2 text-right">
                                <div className="text-sm font-semibold text-gray-800">
                                    {trans('website.from')} {flight.currency}
                                </div>
                                <div className="text-theme text-2xl font-semibold">{flight.price}</div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-5 flex flex-col justify-between gap-4 md:flex-row md:items-center">
                        {/* Flight meta info */}
                        <div className="flex items-center justify-between gap-4 text-sm text-gray-600 md:justify-start">
                            <div className="flex items-center">
                                <Clock size={16} className="mr-1" />
                                <span>
                                    {trans('website.flightDuration')}: <span className="font-semibold text-gray-800">{flight.duration}</span>
                                </span>
                            </div>
                            <div className="flex items-center">
                                <FlightClassSVG />
                                <span className="ml-1">
                                    {trans('website.class')}: {flight.class}
                                </span>
                            </div>
                        </div>

                        {/* Toggle button */}
                        {flightDetailBtn && (
                            <Button variant="theme" className="w-full md:w-auto" onClick={() => setDetailsOpen(!detailsOpen)}>
                                {trans('website.flightDetails')}
                                {detailsOpen ? <ChevronUp className="ml-2" size={18} /> : <ChevronDown className="ml-2" size={18} />}
                            </Button>
                        )}
                    </div>
                </CardContent>
            </Card>

            {/* Expanded details section */}
            {detailsOpen && (
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {/* Left side - Flight details */}
                    <div className="rounded-lg bg-white p-6 shadow-lg">
                        <h3 className="mb-4 text-lg font-semibold">{trans('website.flightDetails')}</h3>

                        <div className="relative border-l-2 border-gray-300 pl-6">
                            {/* Departure details */}
                            <div className="relative mb-6">
                                <div className="absolute top-0 -left-[28px] h-2 w-2 rounded-full bg-gray-700"></div>
                                <div className="font-medium text-gray-800">{flight.departureTerminalTime}</div>
                                <div className="mt-1 font-medium">
                                    {flight.departureCity}, {flight.departure}
                                </div>
                                <div className="text-sm text-gray-600">{flight.departureAirport}</div>
                            </div>

                            {/* Duration indicator */}
                            <div className="mb-6 flex items-center border-y py-3 text-sm text-gray-500">
                                <Clock size={16} className="mr-2" />
                                {flight.detailedDuration}
                            </div>

                            {/* Arrival details */}
                            <div className="relative">
                                <div className="mt-1 font-medium">
                                    {flight.arrivalCity}, {flight.arrival}
                                </div>
                                <div className="text-sm text-gray-600">{flight.arrivalAirport}</div>
                                <div className="font-medium text-gray-800">{flight.arrivalTerminalTime}</div>
                                <div className="absolute bottom-0 -left-[28px] h-2 w-2 rounded-full bg-gray-700"></div>
                            </div>
                        </div>
                    </div>

                    {/* Right side - Fare details */}
                    <Tabs defaultValue="economy" className="">
                        <TabsList className="bg-theme grid w-full grid-cols-2">
                            <TabsTrigger value="economy">Economy</TabsTrigger>
                            <TabsTrigger value="business">Business</TabsTrigger>
                        </TabsList>
                        <TabsContent value="economy">
                            <Card>
                                <CardContent>
                                    {/* Fare details */}
                                    <div>
                                        <div className="mb-4 flex justify-between">
                                            <h3 className="text-lg font-semibold">{trans('website.economyFlexible')}</h3>
                                            <div className="text-right">
                                                <div className="text-xl font-bold text-amber-500">
                                                    {flight.currency} {flight.price}
                                                </div>
                                                <div className="text-xs text-gray-500">{trans('website.priceFor1Passenger')}</div>
                                            </div>
                                        </div>

                                        <div className="space-y-3 text-sm text-gray-700">
                                            <div className="flex items-center">
                                                <Suitcase size={16} className="mr-3" />
                                                <span>
                                                    {flight.bagAllowance} {trans('website.bagAllowance')}
                                                </span>
                                            </div>
                                            {flight.hasSeatSelection && (
                                                <div className="flex items-center">
                                                    <div className="mr-3 flex h-4 w-4 items-center justify-center">
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            width="16"
                                                            height="16"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="2"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        >
                                                            <path d="M18 5H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Z" />
                                                            <path d="M6 9h12" />
                                                            <path d="M6 17h12" />
                                                            <path d="M10 5v14" />
                                                            <path d="M14 5v14" />
                                                        </svg>
                                                    </div>
                                                    <span>{trans('website.standardSeatSelection')}</span>
                                                </div>
                                            )}
                                            {flight.hasMealService && (
                                                <div className="flex items-center">
                                                    <Utensils size={16} className="mr-3" />
                                                    <span>{trans('website.mealService')}</span>
                                                </div>
                                            )}
                                            {flight.hasFullRefund && (
                                                <div className="flex items-center">
                                                    <div className="mr-3 flex h-4 w-4 items-center justify-center">
                                                        <RefundSVG />
                                                    </div>
                                                    <span>{trans('website.fullRefund')}</span>
                                                </div>
                                            )}
                                            {flight.hasWifi && (
                                                <div className="flex items-center">
                                                    <Wifi size={16} className="mr-3" />
                                                    <span>{trans('website.wifiAvailable')}</span>
                                                </div>
                                            )}
                                        </div>

                                        <Button variant="theme" className="mt-4 w-full rounded-md">
                                            {trans('website.addPassengers')}
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>

                        <TabsContent value="business">
                            <Card>
                                <CardContent>
                                    {/* Fare details */}
                                    <div>
                                        <div className="mb-4 flex justify-between">
                                            <h3 className="text-lg font-semibold">{trans('website.businessFlexible')}</h3>
                                            <div className="text-right">
                                                <div className="text-xl font-bold text-amber-500">
                                                    {flight.currency} {flight.price}
                                                </div>
                                                <div className="text-xs text-gray-500">{trans('website.priceFor1Passenger')}</div>
                                            </div>
                                        </div>

                                        <div className="space-y-3 text-sm text-gray-700">
                                            <div className="flex items-center">
                                                <Suitcase size={16} className="mr-3" />
                                                <span>
                                                    {flight.bagAllowance} {trans('website.bagAllowance')}
                                                </span>
                                            </div>
                                            {flight.hasSeatSelection && (
                                                <div className="flex items-center">
                                                    <div className="mr-3 flex h-4 w-4 items-center justify-center">
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            width="16"
                                                            height="16"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="2"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        >
                                                            <path d="M18 5H6a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2Z" />
                                                            <path d="M6 9h12" />
                                                            <path d="M6 17h12" />
                                                            <path d="M10 5v14" />
                                                            <path d="M14 5v14" />
                                                        </svg>
                                                    </div>
                                                    <span>{trans('website.standardSeatSelection')}</span>
                                                </div>
                                            )}
                                            {flight.hasMealService && (
                                                <div className="flex items-center">
                                                    <Utensils size={16} className="mr-3" />
                                                    <span>{trans('website.mealService')}</span>
                                                </div>
                                            )}
                                            {flight.hasFullRefund && (
                                                <div className="flex items-center">
                                                    <div className="mr-3 flex h-4 w-4 items-center justify-center">
                                                        <svg
                                                            xmlns="http://www.w3.org/2000/svg"
                                                            width="16"
                                                            height="16"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="2"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        >
                                                            <path d="M17 12a5 5 0 0 0-5-5m5 5a5 5 0 0 1-5 5m5-5H3m9 5a5 5 0 0 1-5-5m5 5V3m-5 9a5 5 0 0 1 5-5" />
                                                        </svg>
                                                    </div>
                                                    <span>{trans('website.fullRefund')}</span>
                                                </div>
                                            )}
                                            {flight.hasWifi && (
                                                <div className="flex items-center">
                                                    <Wifi size={16} className="mr-3" />
                                                    <span>{trans('website.wifiAvailable')}</span>
                                                </div>
                                            )}
                                        </div>

                                        <Button variant="theme" className="mt-4 w-full rounded-md">
                                            {trans('website.addPassengers')}
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </TabsContent>
                    </Tabs>
                </div>
            )}
        </>
    );
}
