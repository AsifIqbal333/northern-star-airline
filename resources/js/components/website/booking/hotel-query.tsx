import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { trans } from 'laravel-translator';

interface PageProps {
    className?: string;
}

export default function HotelQuery({ className }: PageProps) {
    return (
        <div className={cn('mb-6 w-full bg-gray-100 p-3 px-5', className)}>
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
                <div className="flex w-full items-center gap-3 lg:w-[50%]">
                    <div className="flex-1 rounded-lg bg-white p-2">
                        <p className="mb-1 text-xs text-gray-500">{trans('website.place')}</p>
                        <p className="text-sm">Mekelle (MQX)</p>
                    </div>
                </div>

                <div className="w-full rounded-lg bg-white p-2 lg:w-[18%]">
                    <p className="mb-1 text-xs text-gray-500">{trans('website.checkIn')}</p>
                    <p className="text-sm">Fri, Jan 23, 2025</p>
                </div>

                <div className="w-full rounded-lg bg-white p-2 lg:w-[18%]">
                    <p className="mb-1 text-xs text-gray-500">{trans('website.checkOut')}</p>
                    <p className="text-sm">Sat, Feb 19, 2025</p>
                </div>

                <div className="mb-4 w-full rounded-lg bg-white p-2 lg:mb-0 lg:w-[18%]">
                    <p className="mb-1 text-xs text-gray-500">{trans('website.passengersRooms')}</p>
                    <p className="text-sm">
                        4 {trans('website.h')} : 45 {trans('website.mint')}
                    </p>
                </div>

                <Button variant="theme" className="w-full lg:w-[8%]">
                    {trans('website.edit')}
                </Button>
            </div>
        </div>
    );
}
