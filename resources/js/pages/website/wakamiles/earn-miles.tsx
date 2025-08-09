import Footer from '@/components/website/footer';
import Heading from '@/components/website/heading';
import HeroSection from '@/components/website/hero-section';
import Section from '@/components/website/section';
import { cn, isOdd } from '@/lib/utils';
import { Head } from '@inertiajs/react';
import { trans } from 'laravel-translator';

export default function EarnMiles() {
    return (
        <>
            <Head title={trans('website.earnMilesTitle')}></Head>

            {/* Hero Section */}
            <HeroSection
                title={trans('website.earnMilesBannerTitle')}
                subtitle={trans('website.earnMilesBannerSubTitle')}
                backgroundImage="/images/banners/cb3f9c982644f6c9b0b8576aa46bc5dcd74e252d.png"
            />

            <main className="mx-auto max-w-7xl px-3 lg:px-0">
                <HowToEarn className="pt-0 pb-5" />
            </main>

            <Footer showPlanTrip={false} />
        </>
    );
}

function HowToEarn({ className }: { className?: string }) {
    const earnWays = [
        {
            id: 'location-123',
            title: trans('website.travelFly'),
            description: trans('website.travelFlyDescription'),
            image: '/images/26085a13e2c0af3e6eb1de7feec6d9537b04b7b1.png',
        },
        {
            id: 'location-124',
            title: trans('website.stayRelax'),
            description: trans('website.stayRelaxDescription'),
            image: '/images/98fd3ba1b6e1701e10c5d05700ef45fd8db2823f.png',
        },
        {
            id: 'location-125',
            title: trans('website.shopDine'),
            description: trans('website.shopDineDescription'),
            image: '/images/317437b9249805f2277798c01391fd46f99aba9f.png',
        },
        {
            id: 'location-126',
            title: trans('website.rentRide'),
            description: trans('website.rentRideDescription'),
            image: '/images/a478f7591822a7614a930db05584865a53bbcf31.png',
        },
    ];
    return (
        <Section className={cn('py-0', className)}>
            <Heading heading={trans('website.howToEarnMile')} />

            <div className="my-12 grid grid-cols-1 gap-8">
                {earnWays.map((item, index: number) => (
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2" key={item.id}>
                        <div className={`h-48 md:h-72 ${!isOdd(index) ? 'order-first' : 'order-first md:order-last'}`}>
                            <img src={item.image} alt={item.title} className="h-full w-full rounded object-cover" />
                        </div>
                        <div className="">
                            <p className="text-theme-gray pb-2 text-base font-normal">{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
}
