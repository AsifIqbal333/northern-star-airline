import { BgGradientFull } from '@/components/bg-gradient';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Footer from '@/components/website/footer';
import Heading from '@/components/website/heading';
import HeroSection from '@/components/website/hero-section';
import Section from '@/components/website/section';
import { EthiopiaHighlights, NeighboringCountries, TigraiHighlights } from '@/constants/place-types';
import { cn } from '@/lib/utils';
import { SharedData } from '@/types';
import { VisitTigariPlace } from '@/types/website';
import { Head, Link, usePage } from '@inertiajs/react';
import { trans } from 'laravel-translator';
import { CircleCheck, MoveRight } from 'lucide-react';

interface PageProps extends SharedData {
    places: VisitTigariPlace[];
}
export default function VisitTigari() {
    const { places } = usePage<PageProps>().props;

    return (
        <>
            <Head title={trans('website.visitTigariTitle')}></Head>

            {/* Hero Section */}
            <HeroSection
                title={trans('website.visitBannerTitle')}
                subtitle={trans('website.visitBannerSubTitle')}
                buttonLabel={trans('website.visitBannerBtnText')}
                elementId="explore-tigrai-destinations"
                backgroundImage="/images/banners/a84b4bc85ef2c83de0f9afbd0e33d008.png"
            />

            <main className="mx-auto max-w-7xl px-3 lg:px-0">
                <Destinations className="" places={places} />
            </main>
            <Map className="py-0 pt-10 pb-10" />
            {/* <Plans className="mx-auto max-w-7xl py-0 pb-10" /> */}

            <Footer showPlanTrip={true} />
        </>
    );
}

function Destinations({ places, className }: { places: VisitTigariPlace[]; className?: string }) {
    const destinations = [
        {
            name: trans('website.tigraiHighlights'),
            places: places
                .filter((item) => item.type === TigraiHighlights)
                .map((item) => {
                    return {
                        name: item.title,
                        slug: item.slug,
                        image: item.thumbnail_image,
                    };
                }),
        },
        {
            name: trans('website.ethiopiaHighlights'),
            places: places
                .filter((item) => item.type === EthiopiaHighlights)
                .map((item) => {
                    return {
                        name: item.title,
                        slug: item.slug,
                        image: item.thumbnail_image,
                    };
                }),
        },
        {
            name: trans('website.neighboringCountries'),
            places: places
                .filter((item) => item.type === NeighboringCountries)
                .map((item) => {
                    return {
                        name: item.title,
                        slug: item.slug,
                        image: item.thumbnail_image,
                    };
                }),
        },
    ];
    return (
        <Section className={cn('py-0', className)} id="explore-tigrai-destinations">
            <Heading heading={trans('website.visitDestinationsTitle')} description={trans('website.visitDestinationsDescription')} />

            <div className="my-8 flex flex-col gap-5">
                {destinations.map((destination) => (
                    <div className="" key={destination.name}>
                        <h3 className="text-theme mb-3 text-base font-medium capitalize md:text-lg xl:text-xl">{destination.name}</h3>
                        <Carousel
                            opts={{
                                align: 'start',
                            }}
                            className="w-full"
                        >
                            <CarouselContent>
                                {/* <div className="flex flex-wrap gap-3"> */}
                                {destination.places.map((place) => (
                                    <CarouselItem key={place.slug} className="basis-1/1 sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
                                        <DestinationCard key={place.slug} place={place} />
                                    </CarouselItem>
                                ))}
                                {/* </div> */}
                            </CarouselContent>

                            <div className="mt-8 flex items-center justify-center gap-3 md:justify-end">
                                <CarouselPrevious className="border-theme text-theme static cursor-pointer disabled:opacity-50" />
                                <CarouselNext className="border-theme text-theme static cursor-pointer disabled:opacity-50" />
                            </div>
                        </Carousel>
                        {/* <div className="flex flex-wrap gap-3">
                            {destination.places.map((place) => (
                                <DestinationCard key={place.slug} place={place} />
                            ))}
                        </div> */}
                    </div>
                ))}
            </div>
        </Section>
    );
}

function Plans({ className }: { className?: string }) {
    const plans = [
        {
            name: trans('website.tigraiExclusive'),
            specifications: [
                trans('website.tigraiExclusiveItem1'),
                trans('website.tigraiExclusiveItem2'),
                trans('website.tigraiExclusiveItem3'),
                trans('website.tigraiExclusiveItem4'),
            ],
            price: 499,
            image: '4b8366226db3ac3915fd7164fdbf0907.png',
        },
        {
            name: trans('website.historicEthiopia'),
            specifications: [
                trans('website.historicEthiopiaItem1'),
                trans('website.historicEthiopiaItem2'),
                trans('website.historicEthiopiaItem3'),
                trans('website.historicEthiopiaItem4'),
            ],
            price: 499,
            image: '670e65e80341c7765d7b684ed18b8d35.jpeg',
        },
        {
            name: trans('website.acrossBorders'),
            specifications: [
                trans('website.acrossBordersItem1'),
                trans('website.acrossBordersItem2'),
                trans('website.acrossBordersItem3'),
                trans('website.acrossBordersItem4'),
            ],
            price: 499,
            image: '3738ec700164f88380238de71ae8b57d.jpeg',
        },
    ];

    return (
        <Section className={cn('pt-12', className)}>
            <Heading heading={trans('website.planYourGateway')} description={trans('website.planYourGatewayDescription')} />

            <div className="my-8 grid grid-cols-1 gap-5 md:grid-cols-3">
                {plans.map((plan) => (
                    <PlanCard key={plan.name} plan={plan} />
                ))}
            </div>
        </Section>
    );
}

function Map({ className }: { className?: string }) {
    return (
        <section className={cn('pb-10 sm:pb-12 md:pb-16', className)}>
            <div
                className={`relative h-[400px] w-full bg-cover bg-center md:h-[544px] md:bg-contain`}
                style={{
                    backgroundImage: `url(/images/263af540a3d030ba3d8c9b167a5bfb25.png)`,
                }}
            ></div>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-4 md:gap-5">
                <Button
                    variant="outline"
                    className="text-theme hover:bg-theme-blue px-4 capitalize transition-all duration-300 hover:text-white md:px-12"
                >
                    {trans('website.viewFullMap')}
                </Button>
                <Button
                    variant="theme"
                    className="hover:bg-theme-blue px-4 text-white capitalize transition-all duration-300 hover:text-white md:px-12"
                >
                    {trans('website.exploreAttractions')}
                </Button>
            </div>
        </section>
    );
}

function DestinationCard({ place }: { place: { name: string; image: string; slug: string } }) {
    return (
        <div className="bg-theme-blue rounded p-3">
            <Link href={route('visit-tigari.show', place.slug)} className="flex flex-col gap-1">
                <h3 className="z-higher mb-2 text-base font-medium text-white capitalize md:text-lg">{place.name}</h3>
                <div
                    className={`relative h-32 w-48 rounded bg-cover bg-center md:h-48 md:w-60`}
                    style={{
                        backgroundImage: `url(${place.image})`,
                        // backgroundImage: place.image,
                    }}
                >
                    <div className="absolute inset-0 z-10 bg-black/10"></div>
                </div>
            </Link>
        </div>
    );
}

function PlanCard({
    plan,
}: {
    plan: {
        name: string;
        specifications: string[];
        price: number;
        image: string;
    };
}) {
    return (
        <div className="group hover:bg-theme-blue flex cursor-pointer flex-col gap-4 rounded border p-3 transition-all duration-300">
            <div
                className={`relative h-48 w-full rounded bg-cover bg-center`}
                style={{
                    backgroundImage: `url(/images/${plan.image})`,
                }}
            >
                <BgGradientFull />
            </div>
            <h3 className="z-higher text-base font-semibold text-black capitalize group-hover:text-white md:text-lg">{plan.name}</h3>
            <p className="text-black group-hover:text-white">{trans('website.whatsIncluded')}</p>
            {plan.specifications.map((spec, index) => (
                <p key={index} className="flex items-center gap-2 text-gray-600 group-hover:text-white">
                    <CircleCheck size={15} className="text-theme" />
                    <span>{spec}</span>
                </p>
            ))}
            <p className="flex items-center gap-2 text-black capitalize group-hover:text-white">
                <span>from</span>
                <span className="text-lg font-bold">
                    {plan.price} {trans('website.perPerson')}
                </span>
            </p>
            <Button variant="theme" className="capitalize">
                <span>{trans('website.holidayDetails')}</span>
                <MoveRight size={16} />
            </Button>
        </div>
    );
}
