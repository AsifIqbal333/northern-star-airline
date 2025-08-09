import BgGradient from '@/components/bg-gradient';
import CategoryFeatureList from '@/components/website/category-feature-list';
import FeatureCard from '@/components/website/feature-card';
import Footer from '@/components/website/footer';
import Heading from '@/components/website/heading';
import HeroSection from '@/components/website/hero-section';
import Section from '@/components/website/section';
import { landmarks, legacies } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Head, Link } from '@inertiajs/react';
import { trans } from 'laravel-translator';
import { MoveUpRight } from 'lucide-react';

export default function AboutTigari() {
    return (
        <>
            <Head title={trans('website.aboutTigariTitle')}></Head>

            {/* Hero Section */}
            <HeroSection
                title={trans('website.aboutBannerTitle')}
                subtitle={trans('website.aboutBannerSubTitle')}
                buttonLabel={trans('website.aboutBannerBtnText')}
                backgroundImage="/images/banners/4b8366226db3ac3915fd7164fdbf0907.png"
            />

            <main className="mx-auto max-w-7xl px-3 lg:px-0">
                <Legacies className="" />
                <Investment className="py-0 pt-10 pb-10" />
                <Tapestries className="py-0 pt-10 pb-10" />
                <Landmarks className="py-0 pt-10 pb-10" />
            </main>

            <Footer showPlanTrip={true} />
        </>
    );
}

function Legacies({ className }: { className?: string }) {
    return (
        <Section className={cn('py-0', className)}>
            <Heading heading={trans('website.aboutLegaciesTitle')} isCenter={false} />

            <div className="my-8 flex flex-col gap-5">
                {legacies.map((legacy) => (
                    <FeatureCard key={legacy.title} item={legacy} imagePosition="right" />
                ))}
            </div>
        </Section>
    );
}

function Investment({ className }: { className?: string }) {
    const investments = [
        {
            title: trans('website.tourism'),
            image: '98be7a59a216279c2db6d14836687a35.jpeg',
            link: 'homepage',
        },
        {
            title: trans('website.agriculture'),
            image: '9a6fe9d13b52aa4097cb12ead1480f11.jpeg',
            link: 'homepage',
        },
        {
            title: trans('website.manufacturing'),
            image: 'dea8cc16cba430ac473d960fa6372707.jpeg',
            link: 'homepage',
        },
        {
            title: trans('website.infrastructure'),
            image: 'fa642d0baa4cccd688ad09a5e9bfdb8e.jpeg',
            link: 'homepage',
        },
    ];

    return (
        <Section className={cn('pt-12', className)}>
            <Heading heading={trans('website.aboutInvestmentsTitle')} description={trans('website.aboutInvestmentsDescription')} />

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
                {investments.map((item) => (
                    <div className="" key={item.title}>
                        <div
                            className={`relative h-48 rounded bg-cover bg-center md:h-60`}
                            style={{
                                backgroundImage: `url(/images/${item.image})`,
                            }}
                        >
                            <BgGradient />
                            <div className="z-999 flex h-full items-end justify-center p-1 md:p-3">
                                <div className="flex flex-col gap-1 text-center">
                                    <h3 className="z-999 text-base font-medium text-white capitalize md:text-lg lg:text-xl">{item.title}</h3>
                                    <Link href={item.link} className="text-theme border-theme z-999 flex items-center gap-2 border-b pb-0.5">
                                        <span className="capitalize">{trans('website.investNow')}</span>
                                        <MoveUpRight size={18} />
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
}

function Tapestries({ className }: { className?: string }) {
    const tapestries = [
        {
            title: trans('website.rockHewnChurchesTitle'),
            description: trans('website.rockHewnChurchesDescription'),
            image: '318760bcab5477808abef02bbc27370e.png',
            link: '/',
        },
        {
            title: trans('website.alNejashiMosqueTitle'),
            description: trans('website.alNejashiMosqueDescription'),
            image: '8140c2ae72a1b2d4371bc3b5421c3344.jpeg',
            link: '/',
        },
        {
            title: trans('website.tigraiCulturalFestivalsTitle'),
            description: trans('website.tigraiCulturalFestivalsDescription'),
            image: '8fa422b0d5700d0acd462fdac2325f6d.png',
            link: '/',
        },
    ];

    return (
        <Section className={cn('pt-12', className)}>
            <CategoryFeatureList
                heading={trans('website.aboutTapestryTitle')}
                description={trans('website.aboutTapestryDescription')}
                items={tapestries}
            />
        </Section>
    );
}

function Landmarks({ className }: { className?: string }) {
    return (
        <Section className={cn('py-0', className)}>
            <Heading
                heading={trans('website.iconicLandmarksAwaitingYou')}
                description={trans('website.iconicLandmarksAwaitingYouDescription')}
                isCenter={false}
            />

            <div className="my-8 flex flex-col gap-5">
                {landmarks.map((legacy) => (
                    <FeatureCard key={legacy.title} item={legacy} imagePosition="left" />
                ))}
            </div>
        </Section>
    );
}
