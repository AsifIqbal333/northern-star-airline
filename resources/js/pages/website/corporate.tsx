import { Button } from '@/components/ui/button';
import FeatureCard from '@/components/website/feature-card';
import Footer from '@/components/website/footer';
import HeroSection from '@/components/website/hero-section';
import LeadershipTeam from '@/components/website/leadership';
import Section from '@/components/website/section';
import { cn } from '@/lib/utils';
import { Head, Link } from '@inertiajs/react';
import { trans } from 'laravel-translator';
import { Info } from 'lucide-react';

export default function Corporate() {
    return (
        <>
            <Head title={trans('website.corporateTitle')}></Head>

            {/* Hero Section */}
            <HeroSection
                title={trans('website.corporateBannerTitle')}
                subtitle={trans('website.corporateBannerSubTitle')}
                backgroundImage="/images/banners/c2e4d95ba2dbc7c6b51d242deb13f2f0.png"
            />

            <main className="mx-auto max-w-7xl px-3 lg:px-0">
                <CompanyForward className="" />
                <Landmarks className="py-0 pt-10 pb-10" />

                <Section className="py-0 pt-5 pb-10">
                    <LeadershipTeam />
                </Section>
            </main>

            <Footer showPlanTrip={true} />
        </>
    );
}

function CompanyForward({ className }: { className?: string }) {
    return (
        <div
            className={cn('h-72 rounded-lg md:h-60', className)}
            style={{ backgroundImage: `url(/images/banners/c2e4d95ba2dbc7c6b51d242deb13f2f0.png)` }}
        >
            <div className="bg-theme-blue/90 h-full rounded-lg px-5 pt-5 text-white">
                <div className="mx-auto mt-0 flex w-full max-w-2xl flex-col items-center justify-center gap-5 rounded-lg md:mt-5">
                    <h3 className="text-lg font-semibold capitalize md:text-xl lg:text-2xl">{trans('website.corporateForwardTitle')}</h3>
                    <p className="text-center text-sm">{trans('website.corporateForwardDescription')}</p>

                    <Link href={route('homepage')} className="text-center">
                        <Button variant="theme" className="cursor-pointer capitalize">
                            {trans('website.becomeAMember')}
                        </Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}

function Landmarks({ className }: { className?: string }) {
    const landmarks = [
        {
            title: trans('website.landmarks1Title'),
            description: trans('website.landmarks1Description'),
            image: 'ca9bb6a07f313de21f5c9686577d5bdda8fcbd59.jpg',
            imagePosition: 'right',
        },
        {
            title: trans('website.landmarks2Title'),
            description: trans('website.landmarks2Description'),
            image: '2bf906ae160e82529bb3ba9aee627f09d47d71b1.jpg',
            imagePosition: 'left',
        },
        {
            title: trans('website.landmarks3Title'),
            description: trans('website.landmarks3Description'),
            image: '467591a3a6cb231967cd5cf88db31ed914d21264.jpg',
            imagePosition: 'right',
        },
        {
            title: trans('website.landmarks4Title'),
            description: trans('website.landmarks4Description'),
            image: 'b2fa18d21d777e136128a76ddfbc34884dc595b1.png',
            imagePosition: 'left',
        },
        {
            title: trans('website.landmarks5Title'),
            description: trans('website.landmarks5Description'),
            image: '8b5018f63886c136fef2a81fb79b4c4501e12e34.png',
            imagePosition: 'right',
        },
    ];
    return (
        <Section className={cn('py-0', className)}>
            <div className="my-8 flex flex-col gap-6">
                {landmarks.map((item, index) => (
                    <FeatureCard key={index} item={item} imagePosition={item.imagePosition as 'right' | 'left'} imageClassName="md:w-80 md:h-40" />
                ))}
            </div>
            <div className="mt-3 flex items-center gap-3 rounded bg-gray-100 p-2.5">
                <Info size={18} className="text-theme" />
                <span className="text-sm font-normal">
                    {trans('website.clickToAccessNorthernStarAirlines')}
                    <Link href={route('support')} className="text-theme">
                        {trans('website.termsAndConditions')}
                    </Link>{' '}
                    {trans('website.frequentlyAskedQuestionsGiftCardPage')}.
                </span>
            </div>
        </Section>
    );
}
