import { BgGradientFull } from '@/components/bg-gradient';
import { BasketSVG, NeuralNetworkSVG, PlaneSVG } from '@/components/svgs';
import { Button } from '@/components/ui/button';
import Footer from '@/components/website/footer';
import Heading from '@/components/website/heading';
import HeroSection from '@/components/website/hero-section';
import Section from '@/components/website/section';
import { cn } from '@/lib/utils';
import { Head, Link } from '@inertiajs/react';
import { trans } from 'laravel-translator';
import { MoveUpRight } from 'lucide-react';
import { JSX } from 'react';

export default function Wakamiles() {
    return (
        <>
            <Head title={trans('website.wakamilesTitle')}></Head>

            {/* Hero Section */}
            <HeroSection
                title={trans('website.wakamilesBannerTitle')}
                subtitle={trans('website.wakamilesBannerSubTitle')}
                buttonLabel={trans('website.wakamilesBannerBtnText')}
                buttonLink={route('wakamiles.register')}
                backgroundImage="/images/banners/44b96165876bb60b89b6ae75b24521e2.png"
            />

            <main className="mx-auto max-w-7xl px-3 lg:px-0">
                <HowToEarnWakamiles className="-mt-5" />
                <RedeemMiles className="py-0 pt-5 pb-10" />
                <LoyaltyJourney className="py-0 pt-5 pb-10" />
            </main>

            <Footer showPlanTrip={true} />
        </>
    );
}

function HowToEarnWakamiles({ className }: { className?: string }) {
    return (
        <Section className={cn('', className)}>
            <Heading heading={trans('website.earnMilesEveryStepOfTheWay')} description={trans('website.howToEarnWakamilesDescription')} />
            <div className="mt-10 flex flex-col items-center gap-5 md:flex-row">
                <div className="w-full md:w-4/12">
                    <Heading heading={trans('website.howToEarnWakamilesTitle')} isCenter={false} />
                </div>
                <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-3 md:w-9/12">
                    <HeadingCard
                        heading={trans('website.flights')}
                        description={trans('website.flightsDescription')}
                        btnText={trans('website.explore')}
                        btnLink={route('wakamiles.earn-miles')}
                        SVGIcon={<PlaneSVG />}
                    />
                    <HeadingCard
                        heading={trans('website.shopping')}
                        description={trans('website.shoppingDescription')}
                        btnText={trans('website.shopNow')}
                        btnLink={route('shop-tigari')}
                        SVGIcon={<BasketSVG />}
                    />
                    <HeadingCard
                        heading={trans('website.partnerServices')}
                        description={trans('website.partnerServicesDescription')}
                        btnText={trans('website.partnerServicesBtn')}
                        btnLink={route('homepage')}
                        SVGIcon={<NeuralNetworkSVG />}
                    />
                </div>
            </div>
        </Section>
    );
}

function LoyaltyJourney({ className }: { className?: string }) {
    return (
        <Section className={cn('', className)}>
            <Heading heading={trans('website.yourLoyaltyJourneyAtAGlance')} description={trans('website.yourLoyaltyJourneyAtAGlanceDescription')} />

            <div className="mt-10 flex flex-col items-center gap-5 md:flex-row">
                <div className="w-full md:w-4/12">
                    <Heading heading="dashboard features" isCenter={false} />
                </div>
                <div className="grid w-full grid-cols-1 gap-5 sm:grid-cols-3 md:w-9/12">
                    <HeadingCard
                        heading={trans('website.loyaltyJourneyFeatures1')}
                        description={trans('website.loyaltyJourneyFeatures1Description')}
                    />
                    <HeadingCard
                        heading={trans('website.loyaltyJourneyFeatures2')}
                        description={trans('website.loyaltyJourneyFeatures2Description')}
                    />
                    <HeadingCard
                        heading={trans('website.loyaltyJourneyFeatures3')}
                        description={trans('website.loyaltyJourneyFeatures3Description')}
                    />
                </div>
            </div>
            <div className="mt-8 text-center">
                <Link href={route('homepage')} className="cursor-pointer">
                    <Button variant="theme" className="cursor-pointer capitalize">
                        {trans('website.accessDashboard')}
                    </Button>
                </Link>
            </div>
        </Section>
    );
}

function RedeemMiles({ className }: { className?: string }) {
    return (
        <Section className={cn('', className)}>
            <Heading heading={trans('website.waysToRedeemMiles')} description={trans('website.waysToRedeemMilesDescription')} />

            <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
                <RedeemMileCard
                    heading={trans('website.reddemMilesWay1Title')}
                    description={trans('website.reddemMilesWay1Description')}
                    btnText={trans('website.redeemMilesBtn')}
                    btnLink={route('homepage')}
                    image="/images/749f108346271156aabfca5a7cba1f9f.jpeg"
                />
                <RedeemMileCard
                    heading={trans('website.reddemMilesWay2Title')}
                    description={trans('website.reddemMilesWay2Description')}
                    btnText={trans('website.redeemMilesBtn')}
                    btnLink={route('homepage')}
                    image="/images/9066c7ebbc133407f32edb4cb50bfaa2.jpeg"
                />
                <RedeemMileCard
                    heading={trans('website.reddemMilesWay3Title')}
                    description={trans('website.reddemMilesWay3Description')}
                    btnText={trans('website.redeemMilesBtn')}
                    btnLink={route('homepage')}
                    image="/images/97e00edff1bcc53993e3667ee6bf3e4d.jpeg"
                />
            </div>
        </Section>
    );
}

function HeadingCard({
    heading,
    description,
    btnText,
    btnLink,
    SVGIcon,
}: {
    heading: string;
    description: string;
    btnText?: string;
    btnLink?: string;
    SVGIcon?: JSX.Element;
}) {
    return (
        <div className="bg-theme-blue flex flex-col items-center gap-2 rounded-lg p-5 text-white">
            {SVGIcon && SVGIcon}
            <h3 className="text-lg font-semibold capitalize">{heading}</h3>
            <p className="text-center text-sm">{description}</p>

            {btnText && (
                <Link href={btnLink!} className="w-full">
                    <Button variant="outline" className="border-theme hover:bg-theme w-full bg-transparent capitalize hover:text-white">
                        {btnText}
                    </Button>
                </Link>
            )}
        </div>
    );
}

function RedeemMileCard({
    heading,
    description,
    btnText,
    btnLink,
    image,
}: {
    heading: string;
    description: string;
    btnText?: string;
    btnLink?: string;
    image?: string;
}) {
    return (
        <div className="from-theme-blue to-theme-blue-light relative flex flex-col gap-2 overflow-hidden rounded-lg bg-gradient-to-b px-5 pt-5 text-white">
            <h3 className="text-lg font-semibold capitalize">{heading}</h3>
            <p className="text-sm">{description}</p>

            {btnText && (
                <Link href={btnLink!} className="text-theme flex cursor-pointer items-center gap-1">
                    <span>{btnText}</span>
                    <MoveUpRight size={18} />
                </Link>
            )}
            {image && (
                // relative ml-16 h-48 w-full rounded-lg bg-cover bg-center style={{ backgroundImage: `url(${image})` }}
                <div className="relative mt-2 h-40">
                    <div className="absolute left-12 h-full w-full">
                        <img src={image} alt={heading} className="h-full w-full rounded-t-lg object-cover" />
                        <BgGradientFull />
                    </div>
                </div>
            )}
        </div>
    );
}
