import { PlanDownSVG, PlanUpSVG, RefreshSVG } from '@/components/svgs';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useFlight } from '@/contexts/flight-context';
import { flightTripTypes } from '@/lib/data';
import { cn } from '@/lib/utils';
import { SelectOption, SharedData } from '@/types';
import { Airport } from '@/types/website';
import { router, usePage } from '@inertiajs/react';
import { format } from 'date-fns';
import { trans } from 'laravel-translator';
import { Calendar as CalendarIcon, Check, ChevronsUpDown } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

interface PageProps extends SharedData {
    airports: Airport[];
}

export default function SearchFlights() {
    const { flight, setFlight } = useFlight();

    const { airports } = usePage<PageProps>().props;
    const airportOptions: SelectOption[] = airports.map((airport) => ({
        value: airport.iata_code,
        label: `${airport.name}, ${airport.iata_code}, ${airport.country_name}`,
    }));

    const [openFrom, setOpenFrom] = useState(false);
    const [openTo, setOpenTo] = useState(false);

    const handleFlightSearch = () => {
        // check here to make sure every entry is selected by user
        if (!flight.tripType || !flight.from || !flight.to || !flight.departure || !flight.arrival) {
            toast.error(trans('website.fillAllFields'));
            return;
        }

        // Update URL with filters
        router.get(route('booking.flights'), flight, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    return (
        <div className="p-4">
            {/* Trip Type Selection */}
            <div className="mb-6 flex space-x-6">
                {flightTripTypes.map((item) => (
                    <TripType
                        key={item.value}
                        tripType={flight.tripType}
                        setTripType={(tripType) => setFlight({ ...flight, tripType })}
                        label={item.label}
                        value={item.value}
                    />
                ))}
            </div>

            {/* Search Form */}
            <div className="space-y-4">
                <div className="flex flex-col items-center gap-3 lg:flex-row lg:gap-5">
                    {/* From */}
                    <div className="relative w-full flex-1">
                        <div className="bg-theme-gray-light flex flex-1 items-center justify-between gap-3 rounded px-2">
                            <div className="w-full">
                                <Label className="text-xs text-gray-400">{trans('website.flightFrom')}</Label>
                                <Popover open={openFrom} onOpenChange={setOpenFrom}>
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant="outline"
                                            role="combobox"
                                            aria-expanded={openFrom}
                                            className="w-full justify-between border-0 bg-transparent pb-2 shadow-none outline-none focus:ring-0 focus-visible:ring-0"
                                        >
                                            {flight.from ? (
                                                airportOptions.find((airport) => airport.value === flight.from)?.label
                                            ) : (
                                                <span className="text-gray-400">{trans('website.flightSearchPlaceholder')}</span>
                                            )}
                                            <ChevronsUpDown className="opacity-50" />
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="z-[999] w-full p-0">
                                        <Command>
                                            <CommandInput placeholder={trans('website.searchAirport')} className="h-9" />
                                            <CommandList>
                                                <CommandEmpty>{trans('website.noAirportFound')}</CommandEmpty>
                                                <CommandGroup>
                                                    {airportOptions.map((airport) => (
                                                        <CommandItem
                                                            // @ts-expect-error ts(2322)
                                                            key={airport.value}
                                                            // @ts-expect-error ts(2322)
                                                            value={airport.value}
                                                            onSelect={(value: string) => {
                                                                setFlight((prev) => ({ ...prev, from: value }));
                                                                setOpenFrom(false);
                                                            }}
                                                        >
                                                            {airport.label}
                                                            <Check
                                                                className={cn('ml-auto', flight.from === airport.value ? 'opacity-100' : 'opacity-0')}
                                                            />
                                                        </CommandItem>
                                                    ))}
                                                </CommandGroup>
                                            </CommandList>
                                        </Command>
                                    </PopoverContent>
                                </Popover>
                            </div>
                            <PlanUpSVG />
                        </div>
                    </div>

                    {/* <RefreshCw size={18} className="hidden text-gray-500 lg:block" /> */}
                    <RefreshSVG />

                    {/* To */}
                    <div className="relative w-full flex-1">
                        <div className="bg-theme-gray-light flex flex-1 items-center justify-between rounded px-2">
                            <div className="w-full">
                                <Label className="text-xs text-gray-400">{trans('website.flightTo')}</Label>
                                <Popover open={openTo} onOpenChange={setOpenTo}>
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant="outline"
                                            role="combobox"
                                            aria-expanded={openTo}
                                            className="w-full justify-between border-0 bg-transparent pb-2 shadow-none outline-none focus:ring-0 focus-visible:ring-0"
                                        >
                                            {flight.to ? (
                                                airportOptions.find((airport) => airport.value === flight.to)?.label
                                            ) : (
                                                <span className="text-gray-400">{trans('website.flightSearchPlaceholder')}</span>
                                            )}
                                            <ChevronsUpDown className="opacity-50" />
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="z-[999] w-full p-0">
                                        <Command>
                                            <CommandInput placeholder={trans('website.searchAirport')} className="h-9" />
                                            <CommandList>
                                                <CommandEmpty>{trans('website.noAirportFound')}</CommandEmpty>
                                                <CommandGroup>
                                                    {airportOptions.map((airport) => (
                                                        <CommandItem
                                                            // @ts-expect-error ts(2322)
                                                            key={airport.value}
                                                            // @ts-expect-error ts(2322)
                                                            value={airport.value}
                                                            onSelect={(value: string) => {
                                                                setFlight((prev) => ({ ...prev, to: value }));
                                                                setOpenTo(false);
                                                            }}
                                                        >
                                                            {airport.label}
                                                            <Check
                                                                className={cn('ml-auto', flight.to === airport.value ? 'opacity-100' : 'opacity-0')}
                                                            />
                                                        </CommandItem>
                                                    ))}
                                                </CommandGroup>
                                            </CommandList>
                                        </Command>
                                    </PopoverContent>
                                </Popover>
                            </div>
                            <PlanDownSVG />
                        </div>
                    </div>
                </div>

                {/* Date Selection */}
                <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {/* Departure Date */}
                    <div className="relative">
                        <div className="bg-theme-gray-light flex w-full items-center justify-between rounded px-2">
                            <div className="flex flex-col">
                                <Label className="text-xs text-gray-400">{trans('website.flightDeparture')}</Label>
                                <Popover key="departure">
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant="outline"
                                            className={cn('border-0 bg-transparent', !flight.departure && 'text-muted-foreground')}
                                        >
                                            {flight.departure ? format(flight.departure, 'PPP') : <span>{trans('website.pickADate')}</span>}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="z-999 w-auto p-0" align="start">
                                        <Calendar
                                            mode="single"
                                            selected={flight.departure}
                                            onSelect={(date) => setFlight((prev) => ({ ...prev, departure: date }))}
                                            initialFocus
                                        />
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
                                <Label className="text-xs text-gray-400">{trans('website.flightReturn')}</Label>
                                <Popover key="return">
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant="outline"
                                            className={cn('border-0 bg-transparent', !flight.departure && 'text-muted-foreground')}
                                        >
                                            {flight.arrival ? format(flight.arrival, 'PPP') : <span>{trans('website.pickADate')}</span>}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="z-999 w-auto p-0" align="start">
                                        <Calendar
                                            mode="single"
                                            selected={flight.arrival}
                                            onSelect={(date) => setFlight((prev) => ({ ...prev, arrival: date }))}
                                            initialFocus
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>
                            <CalendarIcon size={20} className="text-theme" />
                        </div>
                    </div>

                    {/* Passengers & Class */}
                    {/* <div className="relative">
                        <div className="bg-theme-gray-light w-full rounded px-2">
                            <Label className="text-xs text-gray-400">{trans('website.passengersClass')}</Label>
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
                    </div> */}
                </div>
            </div>

            {/* Promo Code and Search Button */}
            <div className="flex flex-col items-center justify-end md:flex-row">
                {/* <button className="mb-4 flex items-center text-yellow-500 transition duration-300 hover:text-yellow-600 md:mb-0">
                    <Plus size={18} />
                    <span className="ml-2 text-sm font-medium">{trans('website.addPromoCode')}</span>
                </button> */}

                <Button variant={'theme'} size={'lg'} className="cursor-pointer px-8" onClick={handleFlightSearch}>
                    {trans('website.searchFlights')}
                </Button>
            </div>
        </div>
    );
}

export function TripType({
    tripType,
    setTripType,
    label,
    value,
}: {
    tripType: string;
    setTripType: (tripType: string) => void;
    label: string;
    value: string;
}) {
    return (
        <div className="flex items-center">
            <input type="radio" id={value} checked={tripType === value} onChange={() => setTripType(value)} className="peer hidden" />
            <label
                htmlFor={value}
                className={cn(
                    "relative cursor-pointer pl-6 select-none before:absolute before:top-1/2 before:left-0 before:h-4 before:w-4 before:-translate-y-1/2 before:rounded-full before:border before:border-gray-500 before:content-[''] peer-checked:after:absolute peer-checked:after:top-1/2 peer-checked:after:left-1 peer-checked:after:h-2 peer-checked:after:w-2 peer-checked:after:-translate-y-1/2 peer-checked:after:rounded-full peer-checked:after:bg-gray-500 peer-checked:after:content-['']",
                    tripType === value && 'before:border-theme peer-checked:after:bg-theme',
                )}
            >
                {label}
            </label>
        </div>
    );
}
