import CarCard from '@/components/website/booking/car-card';
import CarResults from '@/components/website/booking/car-result';
import Payment from '@/components/website/booking/payment';
import ReserveCarSeat from '@/components/website/booking/reserve-car-seat';
import Footer from '@/components/website/footer';
import Heading from '@/components/website/heading';
import Navbar from '@/components/website/navbar';
import { useCarRental } from '@/contexts/car-context';
import { cn } from '@/lib/utils';
import { Car } from '@/types/website';
import { Head } from '@inertiajs/react';
import { trans } from 'laravel-translator';
import { useEffect } from 'react';

interface PageProps {
    pickUp: string;
    dropOff: string;
    pickUpDate: string;
    dropOffDate: string;
    cars: Car[];
}

export default function SearchFlight(props: PageProps) {
    const { steps, step, setStep, carRental, setCarRentalQuery } = useCarRental();

    // save value to state if user refresh the page
    useEffect(() => {
        setCarRentalQuery({
            pickUp: props.pickUp,
            dropOff: props.dropOff,
            pickUpDate: new Date(props.pickUpDate),
            dropOffDate: new Date(props.dropOffDate),
        });
    }, [props, setCarRentalQuery]);

    return (
        <>
            <Head title={trans('website.carRental')}></Head>
            <header>
                <Navbar className="bg-theme-blue relative" />
            </header>
            <main className="px-5 md:px-0">
                <div className="mt-10 mb-8 flex flex-col items-center gap-5 lg:gap-7">
                    <Heading heading={trans('website.searchFlight')} isCenter={true} />
                    <div className="flex flex-wrap items-center gap-3">
                        {steps.map((item) => (
                            <button
                                key={item.value}
                                className={cn(
                                    'cursor-pointer rounded-full border border-gray-200 px-4 py-1.5 text-sm',
                                    step === item.value && 'border-theme bg-theme text-white',
                                )}
                                onClick={() => {
                                    if (step === 'chooseCars' && !carRental) {
                                        return;
                                    }

                                    setStep(item.value);
                                }}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>

                {step === 'chooseCars' && <CarResults cars={props.cars} />}
                {step === 'reserveYourSeat' && <ReserveCarSeat className="mx-auto mb-10 max-w-7xl" />}
                {step === 'payment' && (
                    <Payment className="mx-auto mb-5 max-w-7xl">
                        <CarCard
                            car={props.cars[0]}
                            carDetailBtn={false}
                            className="rounded-none border-0 border-b pt-0 shadow-none"
                            cardContentClassName="px-0"
                            showPrice={false}
                        />
                    </Payment>
                )}
            </main>
            <Footer showPlanTrip={false} />
        </>
    );
}
