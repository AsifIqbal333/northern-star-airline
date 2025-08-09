import HotelCard from '@/components/website/booking/hotel-card';
import HotelResults from '@/components/website/booking/hotel-result';
import Payment from '@/components/website/booking/payment';
import ReserveHotel from '@/components/website/booking/reserve-hotel';
import Footer from '@/components/website/footer';
import Heading from '@/components/website/heading';
import Navbar from '@/components/website/navbar';
import { hotels } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Head } from '@inertiajs/react';
import { trans } from 'laravel-translator';
import { useState } from 'react';

const steps = [
    { label: trans('website.selectLocation'), value: 'selectLocation' },
    { label: trans('website.chooseHotel'), value: 'chooseHotel' },
    { label: trans('website.reserveHotel'), value: 'reserveHotel' },
    { label: trans('website.payment'), value: 'payment' },
];
export default function SearchFlight() {
    const [step, setStep] = useState(steps[1].value);

    return (
        <>
            <Head title={trans('website.hotelBooking')}></Head>
            <header>
                <Navbar className="bg-theme-blue relative" />
            </header>
            <main className="px-5 md:px-0">
                <div className="mt-10 mb-8 flex flex-col items-center gap-5 lg:gap-7">
                    <Heading heading={trans('website.hotelBooking')} isCenter={true} />
                    <div className="flex flex-wrap items-center gap-3">
                        {steps.map((item) => (
                            <button
                                key={item.value}
                                className={cn(
                                    'cursor-pointer rounded-full border border-gray-200 px-4 py-1.5 text-sm',
                                    step === item.value && 'border-theme bg-theme text-white',
                                )}
                                onClick={() => setStep(item.value)}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>

                {step === 'chooseHotel' && <HotelResults hotels={hotels} />}
                {step === 'reserveHotel' && <ReserveHotel hotel={hotels[0]} className="mx-auto mb-10 max-w-7xl" />}
                {step === 'payment' && (
                    <Payment className="mx-auto mb-5 max-w-7xl">
                        <HotelCard
                            hotel={hotels[0]}
                            hotelDetailBtn={false}
                            className="rounded-none border-0 border-b pt-0 shadow-none"
                            hotelContentClassName="px-0"
                            showPrice={false}
                        />
                    </Payment>
                )}
            </main>
            <Footer showPlanTrip={false} />
        </>
    );
}
