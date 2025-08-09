import { BookingSVG, PriceSVG, SupportSVG } from '@/components/svgs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { SearchBooking } from '@/components/website/booking/search';
import Footer from '@/components/website/footer';
import Heading from '@/components/website/heading';
import HeroSection from '@/components/website/hero-section';
import Section from '@/components/website/section';
import { faqs } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Head } from '@inertiajs/react';
import { trans } from 'laravel-translator';
import { MoveUpRight } from 'lucide-react';

export default function Booking() {
    return (
        <>
            <Head title={trans('website.bookingTitle')}></Head>

            <div className="relative">
                {/* Hero Section */}
                <HeroSection
                    title={trans('website.bookingBannerTitle')}
                    subtitle={trans('website.bookingBannerSubTitle')}
                    buttonLabel={trans('website.bookingBannerBtnText')}
                    backgroundImage="/images/banners/91c0a50f95284b41d3091de44ce19c24.png"
                />

                {/*  top-10   -bottom-36 -bottom-[35rem]*/}
                <div className="z-[999] mt-5 mb-10 lg:absolute lg:right-0 lg:-bottom-64 lg:left-0 lg:mt-0 lg:mb-0">
                    <SearchBooking showRecommendations={true} />
                </div>
            </div>

            <main className="mx-auto max-w-7xl px-3 lg:mt-80 lg:px-0">
                {/* <Flights className="mt-10" flights={flights} /> */}
                <WhyBookWithUs className="mt-10 pt-0 pb-0 md:mt-20 lg:pb-12" />
                <EnhanceJourney className="py-5" />
                <FAQs className="py-0 pt-0 pb-10" />
            </main>

            <Footer showPlanTrip={false} />
        </>
    );
}

function WhyBookWithUs({ className }: { className?: string }) {
    const reasons = [
        {
            title: trans('website.seamlessBooking'),
            description: trans('website.seamlessBookingDescription'),
            icon: <BookingSVG />,
        },
        {
            title: trans('website.priceAssurance'),
            description: trans('website.priceAssuranceDescription'),
            icon: <PriceSVG />,
        },
        {
            title: trans('website.support247'),
            description: trans('website.support247Description'),
            icon: <SupportSVG />,
        },
    ];
    return (
        <Section className={className}>
            <div className="flex flex-col items-center gap-4 md:flex-row md:gap-0">
                <div className="w-full md:w-[40%]">
                    <Heading heading={trans('website.whyBookWithUsTitle')} description={trans('website.whyBookWithUsDescription')} isCenter={false} />
                </div>

                <div className="flex w-full flex-col items-center justify-end gap-4 md:w-[60%] md:flex-row">
                    {reasons.map((item) => (
                        <div
                            className="bg-theme-blue flex min-h-[140px] w-full flex-col items-center gap-2 rounded p-3 py-5 md:w-auto"
                            key={item.title}
                        >
                            {item.icon}
                            <h3 className="text-base font-medium text-white capitalize">{item.title}</h3>
                            <p className={`text-center text-xs font-normal text-white capitalize md:text-sm`}>{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
}

function EnhanceJourney({ className }: { className?: string }) {
    const enhancements = [
        {
            title: trans('website.enhancementItem1Title'),
            description: trans('website.enhancementItem1Description'),
            image: '89b0f37fc58ed51ca697cc3345388adc.jpeg',
        },
        {
            title: trans('website.enhancementItem2Title'),
            description: trans('website.enhancementItem2Description'),
            image: '5ed8467cc5ac4529326ec697e2f555bf.jpeg',
        },
        {
            title: trans('website.enhancementItem3Title'),
            description: trans('website.enhancementItem3Description'),
            image: 'f45a4d7f98676a5f69a9c9994b1ff4fc.jpeg',
        },
    ];
    return (
        <Section className={className}>
            <Heading heading={trans('website.enhanceYourJourney')} description={trans('website.enhanceYourJourneyDescription')} />

            <div className="my-8 grid grid-cols-1 gap-5 md:grid-cols-3">
                {enhancements.map((item, index) => (
                    <EnhancementCard key={index} item={item} />
                ))}
            </div>
        </Section>
    );
}

function FAQs({ className }: { className?: string }) {
    return (
        <Section className={cn('pt-12', className)}>
            <Heading heading={trans('website.frequentlyAskedQuestions')} />

            <div className="mx-auto mt-8 max-w-4xl md:mt-10">
                <Accordion type="single" collapsible className="space-y-4">
                    {faqs.map((faq) => (
                        <AccordionItem value={`item-${faq.id}`} key={faq.id} className="bg-theme-gray-light rounded border-0 p-2 px-3">
                            <AccordionTrigger className="font-semibold capitalize">
                                {trans('website.q')}: {faq.question}
                            </AccordionTrigger>
                            <AccordionContent>{faq.answer}</AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </Section>
    );
}

function EnhancementCard({
    item,
}: {
    item: {
        title: string;
        description: string;
        image: string;
    };
}) {
    return (
        <div className="flex flex-col gap-4 p-3">
            <div
                className={`relative h-52 w-full rounded bg-cover bg-center`}
                style={{
                    backgroundImage: `url(/images/${item.image})`,
                }}
            >
                <div className="absolute inset-0 z-10 bg-black/10"></div>
            </div>
            <div className="flex items-center justify-between">
                <h3 className="z-higher text-sm font-semibold text-black capitalize group-hover:text-white md:text-base">{item.title}</h3>
                <MoveUpRight width={16} className="text-theme" />
            </div>
            <p className="text-sm text-gray-500">{item.description}</p>
        </div>
    );
}
