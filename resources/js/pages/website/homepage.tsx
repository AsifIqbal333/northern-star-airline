import BgGradient from '@/components/bg-gradient';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { SearchBooking } from '@/components/website/booking/search';
import CategoryFeatureList from '@/components/website/category-feature-list';
import CircleLink from '@/components/website/circle-link';
import Footer from '@/components/website/footer';
import Heading from '@/components/website/heading';
import HeroSection from '@/components/website/hero-section';
import Section from '@/components/website/section';
import { landmarks, legacies } from '@/lib/data';
import { cn, isOdd } from '@/lib/utils';
import { Head, Link } from '@inertiajs/react';
import { trans } from 'laravel-translator';
import { MoveUpRight, Plane } from 'lucide-react';

export default function Homepage() {
    return (
        <>
            <Head title={trans('website.homepageTitle')}></Head>

            <div className="relative">
                {/* Hero Section */}
                <HeroSection
                    title={trans('landing.bannerTitle')}
                    subtitle={trans('landing.bannerSubTitle')}
                    buttonLabel={trans('landing.bannerBtnText')}
                    backgroundImage="/images/banners/e7a76925bd765bbf37c1123b8194a7f1.png"
                />

                {/*  top-10   -bottom-36 -bottom-[35rem]*/}
                <div className="z-[999] mt-5 mb-10 lg:absolute lg:right-0 lg:-bottom-36 lg:left-0 lg:mt-0 lg:mb-0">
                    {/* <div className="mx-auto max-w-5xl">
                        <SearchBooking />
                    </div> */}
                    <SearchBooking />
                </div>
            </div>

            <main className="mx-auto max-w-7xl px-3 lg:mt-56 lg:px-0">
                <ManageYourBooking className="pt-0 pb-0 lg:pb-12" />
                <Legacies className="py-5" />
                <Landmarks className="py-0 pt-0 pb-10" />
                <PlanJourney className="py-0 pt-0 pb-10" />
                <ShopTigari className="py-0 pt-0 pb-10" />
                <WakaMiles className="py-0 pt-0 pb-10" />
            </main>

            <Footer showPlanTrip={false} />
        </>
    );
}

function ManageYourBooking({ className }: { className?: string }) {
    return (
        <Section className={className}>
            <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
                <div
                    className="relative col-span-1 h-48 rounded bg-cover bg-center md:col-span-2 md:h-96"
                    style={{
                        backgroundImage: `url(/images/91c0a50f95284b41d3091de44ce19c24.png)`,
                    }}
                >
                    <BgGradient />
                    <div className="h-full p-1">
                        <div className="flex justify-end md:hidden">
                            <CircleLink link="homepage" />
                        </div>

                        <div className="flex h-[80%] items-end justify-between p-1 md:h-full md:p-3">
                            <h3 className="z-999 text-base font-medium text-white capitalize md:text-lg lg:text-xl">
                                {trans('website.manageYourBooking')}
                            </h3>
                            <CircleLink link="homepage" className="hidden md:block" />
                        </div>
                    </div>
                </div>
                <div
                    className="relative h-48 rounded bg-cover bg-center md:h-96"
                    style={{
                        backgroundImage: `url(/images/456850b4ef9d36d6d42a22ffeb4934be.png)`,
                    }}
                >
                    <BgGradient />

                    <div className="h-full p-1">
                        <div className="flex justify-end md:hidden">
                            <CircleLink link="homepage" />
                        </div>

                        <div className="flex h-[80%] items-end justify-between p-1 md:h-full md:p-3">
                            <h3 className="z-999 text-base font-medium text-white capitalize md:text-lg lg:text-xl">
                                {trans('website.trackYourWakamiles')}
                            </h3>
                            <CircleLink link="homepage" className="hidden md:block" />
                        </div>
                    </div>
                </div>
                <div className="hidden gap-4 md:flex md:flex-col">
                    <div
                        className="relative h-48 rounded bg-cover"
                        style={{
                            backgroundImage: `url(/images/74fc971ed8711464ee63903d13651e14.png)`,
                        }}
                    >
                        <BgGradient />
                        <div className="h-full p-1">
                            <div className="flex justify-end md:hidden">
                                <CircleLink link="homepage" />
                            </div>

                            <div className="flex h-[80%] items-end justify-between p-1 md:h-full md:p-3">
                                <h3 className="z-999 text-base font-medium text-white capitalize md:text-lg lg:text-xl">
                                    {trans('website.exploreTigrai')}
                                </h3>
                                <CircleLink link="homepage" className="hidden md:block" />
                            </div>
                        </div>
                    </div>
                    <div
                        className="relative h-44 rounded bg-cover bg-center"
                        style={{
                            backgroundImage: `url(/images/be9b8633b442185c81a16a9bc77eb6c5.png)`,
                        }}
                    >
                        <BgGradient />
                        <div className="h-full p-1">
                            <div className="flex justify-end md:hidden">
                                <CircleLink link="homepage" />
                            </div>

                            <div className="flex h-[80%] items-end justify-between p-1 md:h-full md:p-3">
                                <h3 className="z-999 text-base font-medium text-white capitalize md:text-lg lg:text-xl">
                                    {trans('website.shopTigraiProducts')}
                                </h3>
                                <CircleLink link="homepage" className="hidden md:block" />
                            </div>
                        </div>
                    </div>
                </div>

                <div
                    className="relative h-48 rounded bg-cover md:hidden"
                    style={{
                        backgroundImage: `url(/images/74fc971ed8711464ee63903d13651e14.png)`,
                    }}
                >
                    <BgGradient />

                    <div className="h-full p-1">
                        <div className="flex justify-end md:hidden">
                            <CircleLink link="homepage" />
                        </div>

                        <div className="flex h-[80%] items-end justify-between p-1 md:h-full md:p-3">
                            <h3 className="z-999 text-base font-medium text-white capitalize md:text-lg lg:text-xl">
                                {trans('website.shopTigraiProducts')}
                            </h3>
                            <CircleLink link="homepage" className="hidden md:block" />
                        </div>
                    </div>
                </div>
                <div
                    className="relative h-48 rounded bg-cover bg-center md:hidden md:h-44"
                    style={{
                        backgroundImage: `url(/images/be9b8633b442185c81a16a9bc77eb6c5.png)`,
                    }}
                >
                    <BgGradient />

                    <div className="h-full p-1">
                        <div className="flex justify-end md:hidden">
                            <CircleLink link="homepage" />
                        </div>

                        <div className="flex h-[80%] items-end justify-between p-1 md:h-full md:p-3">
                            <h3 className="z-999 text-base font-medium text-white capitalize md:text-lg lg:text-xl">
                                {trans('website.manageYourBooking')}
                            </h3>
                            <CircleLink link="homepage" className="hidden md:block" />
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
}

function Legacies({ className }: { className?: string }) {
    return (
        <Section className={className}>
            <Heading heading={trans('website.legaciesTitle')} description={trans('website.legaciesDescription')} />

            <div className="my-12 grid grid-cols-1 gap-4">
                {legacies.map((legacy, index: number) => (
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2" key={legacy.title}>
                        <div
                            className={`relative h-48 rounded bg-cover bg-center md:h-72 ${isOdd(index) ? 'order-first' : 'order-first md:order-last'}`}
                            style={{
                                backgroundImage: `url(/images/${legacy.image})`,
                            }}
                        >
                            <BgGradient />
                            <div className="flex h-full items-end p-1 md:p-3">
                                <h3 className="z-999 text-base font-medium text-white capitalize md:text-lg lg:text-xl">{legacy.title}</h3>
                            </div>
                        </div>
                        <div className="">
                            <p className="text-theme-gray pb-2 text-base font-normal">{legacy.description}</p>
                            <Link href={route(legacy.link)} className="text-theme flex items-center gap-1">
                                <span>{trans('website.view')}</span>
                                <MoveUpRight width={18} />
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
}

function Landmarks({ className }: { className?: string }) {
    return (
        <Section className={className}>
            <Heading heading={trans('website.landmarksTitle')} description={trans('website.landmarksDescription')} />

            <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
                {landmarks.map((item) => (
                    <div className="" key={item.title}>
                        <div
                            className={`relative h-48 rounded bg-cover bg-center md:h-72`}
                            style={{
                                backgroundImage: `url(/images/${item.image})`,
                            }}
                        >
                            <BgGradient />
                            <div className="flex h-full items-end justify-center p-1 md:p-3">
                                <h3 className="z-999 text-base font-medium text-white capitalize md:text-lg lg:text-xl">{item.title}</h3>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
}

function PlanJourney({ className }: { className?: string }) {
    const journeies = [
        {
            title: trans('website.bookFlightsToYourNextAdventure'),
            image: '3389954fb11bfd726bb56f720d0086e7.png',
            type: 'flights',
            link: 'homepage',
        },
        {
            title: trans('website.driveYourWayThroughTigrai'),
            image: '61fbc25f08d20b2f371bf7354fa10dbc.png',
            type: 'car rental',
            link: 'homepage',
        },
        {
            title: trans('website.findComfortableStaysEverywhere'),
            image: 'e7454ba1027393497ca891f96c374f3b.png',
            type: 'hotels',
            link: 'homepage',
        },
        {
            title: trans('website.discoverTigraiLikeNeverBefore'),
            image: 'ee9590cbad6f65ebffdcb13f1ee8077f.png',
            type: 'tours',
            link: 'homepage',
        },
    ];

    return (
        <Section className={cn('pt-12', className)}>
            <Heading heading={trans('website.planYourPerfectJourney')} isCenter={false} />

            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
                {journeies.map((item) => (
                    <div
                        className="relative h-48 rounded bg-cover bg-center md:h-60"
                        style={{
                            backgroundImage: `url(/images/${item.image})`,
                        }}
                        key={item.title}
                    >
                        <BgGradient />
                        <div className="p-3">
                            <Badge className="bg-black/50 capitalize">{item.type}</Badge>
                        </div>
                        <div className="h-[70%] p-1 md:h-[80%]">
                            <div className="flex h-full items-end justify-between p-1 md:p-3">
                                <h3 className="z-999 text-sm font-medium text-white capitalize md:text-lg lg:text-xl">{item.title}</h3>
                                <CircleLink link={item.link} />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
}

function ShopTigari({ className }: { className?: string }) {
    const shopItems = [
        {
            title: trans('website.shebaCollectibles'),
            description: trans('website.productsFromSheba'),
            image: '91c0a50f95284b41d3091de44ce19c24.png',
            link: '/',
        },
        {
            title: trans('website.madeInTigrai'),
            description: trans('website.productsFromTigrai'),
            image: '91c0a50f95284b41d3091de44ce19c24.png',
            link: '/',
        },
        {
            title: trans('website.sodaGiftCards'),
            description: trans('website.productsFromSoda'),
            image: '91c0a50f95284b41d3091de44ce19c24.png',
            link: '/',
        },
    ];

    return (
        <Section className={cn('pt-12', className)}>
            <CategoryFeatureList
                heading={trans('website.shopTheBestOfTigrai')}
                description={trans('website.discoverUniqueCrafts')}
                items={shopItems}
            />
        </Section>
    );
}

function WakaMiles({ className }: { className?: string }) {
    const wakaMilesHome = [
        {
            title: trans('website.earnMiles'),
            description: trans('website.earnMilesDescription'),
            btnText: trans('website.howEarnMiles'),
            link: 'homepage',
        },
        {
            title: trans('website.redeemMiles'),
            description: trans('website.redeemMilesDescription'),
            btnText: trans('website.redeemYourMiles'),
            link: 'homepage',
        },
        {
            title: trans('website.memberDashboard'),
            description: trans('website.trackMiles'),
            btnText: trans('website.viewDashboard'),
            link: 'homepage',
        },
        {
            title: trans('website.promotions'),
            description: trans('website.enjoyExclusiveOffers'),
            btnText: trans('website.viewPromotions'),
            link: 'homepage',
        },
    ];

    return (
        <Section className={cn('pt-12', className)}>
            <Heading heading={trans('website.unlockTheWorldOfWakaMiles')} description={trans('website.discoverThePerks')} />

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4">
                {wakaMilesHome.map((item, index: number) => (
                    <WakaMile key={item.title} item={item} index={index} />
                ))}
            </div>
        </Section>
    );
}

function WakaMile({
    item,
    index,
}: {
    index: number;
    item: {
        title: string;
        description: string;
        btnText: string;
        link: string;
    };
}) {
    const handleBackground = (index: number) => {
        switch (index) {
            case 0:
                return 'bg-[#1B1D41]';
            case 1:
                return 'bg-[#173F4F]';
            case 2:
                return 'bg-[#3E2747]';
            default:
                return 'bg-[#705A2F]';
        }
    };
    return (
        <div className={`${handleBackground(index)} flex flex-col items-center justify-center gap-3 rounded p-4 text-white`}>
            <Plane size={20} />
            <h3 className="text-center text-sm font-medium capitalize md:text-lg">{item.title}</h3>
            <p className="pb-2 text-center text-xs font-normal capitalize">{item.description}</p>
            <Button variant="outline" className="text-black capitalize">
                {item.btnText}
            </Button>
        </div>
    );
}
