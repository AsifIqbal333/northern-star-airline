import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { Flight } from '@/types/global';
import { format } from 'date-fns';
import { trans } from 'laravel-translator';
import { CalendarIcon, User } from 'lucide-react';
import { useState } from 'react';
import FlightCard from './flight-card';

interface PassengersProps {
    flight: Flight;
    className?: string;
}
const initialPassengers = [
    {
        title: 'Adult 1',
        value: 1,
    },
    {
        title: 'Adult 2',
        value: 1,
    },
    {
        title: 'Child 1',
        value: 1,
    },
];

export default function Passengers({ flight, className }: PassengersProps) {
    // setPassengers
    const [passengers] = useState(initialPassengers);
    const [selectedPassenger, setSelectedPassenger] = useState(initialPassengers[0]);
    const [date, setDate] = useState<Date>();

    return (
        <div className={cn('border-theme rounded-lg border p-5', className)}>
            <FlightCard flight={flight} flightDetailBtn={false} className="rounded-none border-0 border-b shadow-none" />
            <div className="mt-5">
                <h3 className="mb-4 text-lg font-medium">{trans('website.passenger')}</h3>
                <div className="flex flex-col gap-3 sm:flex-row">
                    <div className="space-y-2">
                        {passengers.map((passenger) => (
                            <div
                                key={passenger.title}
                                className={cn(
                                    'flex w-36 cursor-pointer items-center gap-2 rounded-md px-2 py-1',
                                    selectedPassenger.title === passenger.title && 'rounded-md bg-gray-200',
                                )}
                                onClick={() => setSelectedPassenger(passenger)}
                            >
                                <User size={20} />
                                <p>{passenger.title}</p>
                            </div>
                        ))}
                    </div>
                    <div className="border-theme flex-1 rounded-md border px-5 pt-3 pb-8">
                        <h3 className="mb-4 text-lg font-medium">{trans('website.selectPassenger')}</h3>
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                            <Input type="text" placeholder="Title" className="h-10" />
                            <Select>
                                <SelectTrigger className="h-10">
                                    <SelectValue placeholder="Gender" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectLabel>Gender</SelectLabel>
                                        <SelectItem value="male">Male</SelectItem>
                                        <SelectItem value="female">Female</SelectItem>
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                            <Input type="text" placeholder="First Name" className="h-10" />
                            <Input type="text" placeholder="Last Name" className="h-10" />
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button
                                        variant={'outline'}
                                        className={cn('h-10 w-full justify-between text-left font-normal', !date && 'text-muted-foreground')}
                                    >
                                        {date ? format(date, 'PPP') : <span>Pick a date</span>}
                                        <CalendarIcon />
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0" align="start">
                                    <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
                                </PopoverContent>
                            </Popover>
                            <Input type="text" placeholder="Nationality" className="h-10" />
                            <Input type="text" placeholder="Phone Number" className="h-10" />
                            <Input type="email" placeholder="Email" className="h-10" />
                        </div>
                    </div>
                </div>
                <div className="mt-5 flex items-end justify-end">
                    <Button variant={'theme'} className="h-9 cursor-pointer px-10">
                        {trans('website.continue')}
                    </Button>
                </div>
            </div>
        </div>
    );
}
