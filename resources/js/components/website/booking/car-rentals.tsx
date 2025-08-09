import { PlanDownSVG, PlanUpSVG, RefreshSVG } from '@/components/svgs';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useCarRental } from '@/contexts/car-context';
import { cn } from '@/lib/utils';
import { router } from '@inertiajs/react';
import { format } from 'date-fns';
import { trans } from 'laravel-translator';
import { Calendar as CalendarIcon } from 'lucide-react';
import { toast } from 'sonner';

export default function CarRentals() {
    const { carRentalQuery, setCarRentalQuery } = useCarRental();
    const handleCarSearch = () => {
        // check here to make sure every entry is selected by user
        if (!carRentalQuery.pickUp || !carRentalQuery.dropOff || !carRentalQuery.pickUpDate || !carRentalQuery.dropOffDate) {
            toast.error(trans('website.fillAllFields'));
            return;
        }

        // Update URL with filters
        router.get(route('booking.car-rentals'), carRentalQuery, {
            preserveState: true,
            preserveScroll: true,
        });
    };

    return (
        <div className="p-4">
            {/* Search Form */}
            <div className="space-y-4">
                <div className="flex flex-col items-center gap-3 lg:flex-row lg:gap-5">
                    {/* From */}
                    <div className="relative w-full flex-1">
                        <div className="bg-theme-gray-light flex flex-1 items-center justify-between rounded px-2">
                            <div className="">
                                <Label className="text-xs text-gray-400">{trans('website.pickUpLocation')}</Label>
                                <Input
                                    type="text"
                                    placeholder={trans('website.mekelle')}
                                    className="h-6 rounded-none border-0 p-0 pb-2 shadow-none outline-none focus:ring-0 focus-visible:ring-0"
                                    value={carRentalQuery.pickUp}
                                    onChange={(e) => setCarRentalQuery((prev) => ({ ...prev, pickUp: e.target.value }))}
                                />
                            </div>
                            <PlanUpSVG />
                        </div>
                    </div>

                    <RefreshSVG />

                    {/* To */}
                    <div className="relative w-full flex-1">
                        <div className="bg-theme-gray-light flex flex-1 items-center justify-between rounded px-2">
                            <div className="">
                                <Label className="text-xs text-gray-400">{trans('website.dropOffLocation')}</Label>
                                <Input
                                    type="text"
                                    placeholder={trans('website.axumAXU')}
                                    className="h-6 rounded-none border-0 p-0 pb-2 shadow-none outline-none focus:ring-0 focus-visible:ring-0"
                                    value={carRentalQuery.dropOff}
                                    onChange={(e) => setCarRentalQuery((prev) => ({ ...prev, dropOff: e.target.value }))}
                                />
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
                                <Label className="text-xs text-gray-400">{trans('website.pickUpDate')}</Label>
                                <Popover key="departure">
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant="outline"
                                            className={cn('border-0 bg-transparent', !carRentalQuery.pickUpDate && 'text-muted-foreground')}
                                        >
                                            {carRentalQuery.pickUpDate ? (
                                                format(carRentalQuery.pickUpDate, 'PPP')
                                            ) : (
                                                <span>{trans('website.pickADate')}</span>
                                            )}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="z-999 w-auto p-0" align="start">
                                        <Calendar
                                            mode="single"
                                            selected={carRentalQuery.pickUpDate}
                                            onSelect={(date) => setCarRentalQuery((prev) => ({ ...prev, pickUpDate: date }))}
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
                                <Label className="text-xs text-gray-400">{trans('website.dropOffDate')}</Label>
                                <Popover key="return">
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant="outline"
                                            className={cn('border-0 bg-transparent', !carRentalQuery.dropOffDate && 'text-muted-foreground')}
                                        >
                                            {carRentalQuery.dropOffDate ? (
                                                format(carRentalQuery.dropOffDate, 'PPP')
                                            ) : (
                                                <span>{trans('website.pickADate')}</span>
                                            )}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="z-999 w-auto p-0" align="start">
                                        <Calendar
                                            mode="single"
                                            selected={carRentalQuery.dropOffDate}
                                            onSelect={(date) => setCarRentalQuery((prev) => ({ ...prev, dropOffDate: date }))}
                                            initialFocus
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>
                            <CalendarIcon size={20} className="text-theme" />
                        </div>
                    </div>

                    {/* Passengers & Class */}
                    {/* <div className="relative hidden">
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

                <Button variant={'theme'} size={'lg'} className="cursor-pointer px-8" onClick={handleCarSearch}>
                    {trans('website.search')}
                </Button>
            </div>
        </div>
    );
}
