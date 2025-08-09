import { Card } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { usePage } from '@inertiajs/react';
import { trans } from 'laravel-translator';
import { useState } from 'react';
import { FlightSVG, HotelSVG, RentalSVG } from '../../svgs';
import CarRentals from './car-rentals';
import SearchFlights from './search-flights';
import SearchHotels from './search-hotels';

const tabs = [
    {
        label: trans('website.bookingFlights'),
        value: 'flight',
        Icon: FlightSVG,
    },
    {
        label: trans('website.bookingCarRentals'),
        value: 'car-rental',
        Icon: RentalSVG,
    },
    {
        label: trans('website.bookingHotels'),
        value: 'hotel',
        Icon: HotelSVG,
    },
];

export const SearchBooking = ({ showRecommendations = false }: { showRecommendations?: boolean }) => {
    const { url } = usePage();

    // Parse query parameters
    const searchParams = new URLSearchParams(url.split('?')[1] || '');
    const tab = searchParams.get('tab');

    const [activeTab, setActiveTab] = useState(() => {
        if (tab && tab === 'car-rentals') {
            return tabs[1].value;
        }

        return tabs[0].value;
    });

    return (
        <>
            <div className="mx-auto max-w-5xl">
                <Card className="overflow-hidden rounded-lg py-0 shadow-lg">
                    <div className="w-full">
                        {/* Tabs */}
                        <div className="flex border-b">
                            {tabs.map((tab) => (
                                <button
                                    key={tab.value}
                                    className={`px-6 py-4 text-sm font-medium ${
                                        activeTab === tab.value ? 'border-b-2 border-yellow-500 text-yellow-500' : 'text-gray-500 hover:text-gray-700'
                                    }`}
                                    onClick={() => setActiveTab(tab.value)}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </div>

                        {/* Flight Search */}
                        {activeTab === 'flight' && <SearchFlights />}
                        {activeTab === 'hotel' && <SearchHotels />}
                        {activeTab === 'car-rental' && <CarRentals />}
                    </div>
                </Card>
            </div>

            {/* Recommendations */}
            {showRecommendations && (
                <>
                    <div className="mt-8 flex flex-wrap items-center justify-center gap-5">
                        {tabs.map((item) => (
                            <div
                                key={item.value}
                                onClick={() => setActiveTab(item.value)}
                                className={cn(
                                    'flex cursor-pointer flex-col items-center gap-1 rounded p-3 px-8 shadow-md',
                                    item.value === activeTab && 'bg-theme',
                                )}
                            >
                                <item.Icon />
                                <span>{item.label}</span>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </>
    );
};
