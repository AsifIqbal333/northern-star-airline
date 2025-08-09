import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';
import { format } from 'date-fns';
import { trans } from 'laravel-translator';
import { Calendar as CalendarIcon, Plus } from 'lucide-react';
import { useState } from 'react';

const places = [
    {
        label: trans('website.mekelle'),
        value: 'mekelle',
    },
    {
        label: trans('website.axumAXU'),
        value: 'oneWay',
    },
];
export default function SearchHotels() {
    const [departure, setDeparture] = useState<Date | undefined>();
    const [arrival, setArrival] = useState<Date | undefined>();
    return (
        <div className="p-4">
            {/* Search Form */}
            <div className="space-y-4">
                <div className="flex flex-col items-center gap-3 lg:flex-row lg:gap-5">
                    {/* From */}
                    <div className="relative w-full">
                        <div className="bg-theme-gray-light w-full rounded px-2">
                            <Label className="text-xs text-gray-400">{trans('website.place')}</Label>
                            <Select>
                                <SelectTrigger className="h-7 w-full border-0 p-0">
                                    <SelectValue placeholder={trans('website.selectPlace')} />
                                </SelectTrigger>
                                <SelectContent className="z-[999]">
                                    {places.map((place) => (
                                        <SelectItem key={place.value} value={place.value}>
                                            {place.label}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>

                {/* Date Selection */}
                <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-3">
                    {/* Departure Date */}
                    <div className="relative">
                        <div className="bg-theme-gray-light flex w-full items-center justify-between rounded px-2">
                            <div className="flex flex-col">
                                <Label className="text-xs text-gray-400">{trans('website.checkIn')}</Label>
                                <Popover key="departure">
                                    <PopoverTrigger asChild>
                                        <Button variant="outline" className={cn('border-0 bg-transparent', !departure && 'text-muted-foreground')}>
                                            {departure ? format(departure, 'PPP') : <span>{trans('website.pickADate')}</span>}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="z-999 w-auto p-0" align="start">
                                        <Calendar mode="single" selected={departure} onSelect={setDeparture} initialFocus />
                                    </PopoverContent>
                                </Popover>
                            </div>
                            <CalendarIcon size={20} className="text-theme" />
                        </div>
                    </div>

                    {/* Return Date */}
                    <div className="relative">
                        <div className="bg-theme-gray-light flex w-full items-center justify-between rounded px-2">
                            <div className="flex flex-col">
                                <Label className="text-xs text-gray-400">{trans('website.checkOut')}</Label>
                                <Popover key="return">
                                    <PopoverTrigger asChild>
                                        <Button variant="outline" className={cn('border-0 bg-transparent', !departure && 'text-muted-foreground')}>
                                            {arrival ? format(arrival, 'PPP') : <span>{trans('website.pickADate')}</span>}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="z-999 w-auto p-0" align="start">
                                        <Calendar mode="single" selected={arrival} onSelect={setArrival} initialFocus />
                                    </PopoverContent>
                                </Popover>
                            </div>
                            <CalendarIcon size={20} className="text-theme" />
                        </div>
                    </div>

                    {/* Passengers & Class */}
                    <div className="relative">
                        <div className="bg-theme-gray-light w-full rounded px-2">
                            <Label className="text-xs text-gray-400">{trans('website.passengersRooms')}</Label>
                            <Select>
                                <SelectTrigger className="h-7 w-full border-0 p-0">
                                    <SelectValue placeholder={trans('website.selectPassengers')} />
                                </SelectTrigger>
                                <SelectContent className="z-[999]">
                                    {Array.from({ length: 20 }, (_, index: number) => (
                                        <SelectItem key={index} value={String(index + 1)}>
                                            {index + 1}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Promo Code and Search Button */}
            <div className="flex flex-col items-center justify-between md:flex-row">
                <button className="mb-4 flex items-center text-yellow-500 transition duration-300 hover:text-yellow-600 md:mb-0">
                    <Plus size={18} />
                    <span className="ml-2 text-sm font-medium">{trans('website.addPromoCode')}</span>
                </button>

                <Link href={route('booking.hotels')}>
                    <Button variant={'theme'} size={'lg'} className="cursor-pointer px-8">
                        {trans('website.searchHotels')}
                    </Button>
                </Link>
            </div>
        </div>
    );
}
