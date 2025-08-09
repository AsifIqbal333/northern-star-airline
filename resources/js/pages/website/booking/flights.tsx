import AdditionalDetails from '@/components/website/booking/additional-details';
import FlightCard from '@/components/website/booking/flight-card';
import FlightsResult from '@/components/website/booking/flights-result';
import Passengers from '@/components/website/booking/passengers';
import Payment from '@/components/website/booking/payment';
import Footer from '@/components/website/footer';
import Heading from '@/components/website/heading';
import Navbar from '@/components/website/navbar';
import { useFlight } from '@/contexts/flight-context';
import { flights } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Head } from '@inertiajs/react';
import { trans } from 'laravel-translator';
import { useEffect, useState } from 'react';

const steps = [
    { label: trans('website.flights'), value: 'flights' },
    { label: trans('website.passengers'), value: 'passengers' },
    { label: trans('website.additionalDetails'), value: 'additionalDetails' },
    { label: trans('website.payment'), value: 'payment' },
];
interface PageProps {
    tripType: string;
    from: string;
    to: string;
    fromAirport: string;
    toAirport: string;
    departure: string;
    arrival: string;
}

export default function SearchFlight(props: PageProps) {
    const [step, setStep] = useState(steps[0].value);
    const { setFlight } = useFlight();

    // save value to state if user refresh the page
    useEffect(() => {
        setFlight({
            tripType: props.tripType,
            from: props.from,
            to: props.to,
            fromAirport: props.fromAirport,
            toAirport: props.toAirport,
            departure: new Date(props.departure),
            arrival: new Date(props.arrival),
        });
    }, [props, setFlight]);

    return (
        <>
            <Head title={trans('website.searchFlights')}></Head>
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
                                onClick={() => setStep(item.value)}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>
                </div>

                {step === 'flights' && <FlightsResult flights={flights} />}
                {step === 'passengers' && <Passengers flight={flights[0]} className="mx-auto mb-10 max-w-6xl" />}
                {step === 'additionalDetails' && <AdditionalDetails flight={flights[0]} className="mx-auto mb-10 max-w-7xl" />}
                {step === 'payment' && (
                    <Payment className="mx-auto mb-5 max-w-7xl">
                        <FlightCard flight={flights[0]} flightDetailBtn={false} className="rounded-none border-0 border-b shadow-none" />
                    </Payment>
                )}
            </main>
            <Footer showPlanTrip={false} />
        </>
    );
}
