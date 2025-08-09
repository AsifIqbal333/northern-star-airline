import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Footer from '@/components/website/footer';
import GetInTouch from '@/components/website/get-in-touch';
import Heading from '@/components/website/heading';
import HeroSection from '@/components/website/hero-section';
import Section from '@/components/website/section';
import { cn } from '@/lib/utils';
import { SuuportPage } from '@/types';
import { FAQS } from '@/types/database';
import { Head, usePage } from '@inertiajs/react';
import { trans } from 'laravel-translator';

export default function Support() {
    const { faqs } = usePage<SuuportPage>().props;
    return (
        <>
            <Head title={trans('website.supportTitle')}></Head>

            {/* Hero Section */}
            <HeroSection
                title={trans('website.supportBannerTitle')}
                subtitle={trans('website.supportBannerSubTitle')}
                backgroundImage="/images/banners/8911ba9c368a31845321d5f5b565221a0a502c54.png"
            />

            <main className="mx-auto max-w-7xl px-3 lg:px-0">
                <FAQs className="" supportFaqs={faqs} />

                <Section id="contact-us" className="mt-5 pt-0 pb-12">
                    <GetInTouch />
                </Section>
            </main>

            <Footer showPlanTrip={true} />
        </>
    );
}

function FAQs({ supportFaqs, className }: { supportFaqs: FAQS[]; className?: string }) {
    return (
        <Section className={cn('py-0', className)}>
            <Heading heading="answers to common questions" description="" />

            <div className="mt-10 w-full">
                <Carousel
                    opts={{
                        align: 'start',
                    }}
                    className="w-full"
                >
                    <CarouselContent className="">
                        {supportFaqs.map((item, index) => {
                            return (
                                <CarouselItem key={index} className="from-theme-blue to-theme-blue-light w-full rounded-lg bg-gradient-to-r p-8">
                                    <div className="flex w-full flex-col items-center gap-5 md:flex-row">
                                        <div className="w-full pl-5 text-center md:w-1/3 md:text-start">
                                            <h3 className="text-theme text-lg font-medium capitalize">{item.type}</h3>
                                        </div>
                                        <div className="w-full md:w-2/3">
                                            <Accordion type="single" collapsible className="w-full space-y-3">
                                                {item.faqs.map((faq) => (
                                                    <AccordionItem
                                                        value={`item-${faq.id}`}
                                                        className="w-full cursor-pointer rounded bg-white px-3 text-black"
                                                    >
                                                        <AccordionTrigger className="cursor-pointer hover:no-underline">
                                                            {faq.question}
                                                        </AccordionTrigger>
                                                        <AccordionContent className="h-auto">{faq.answer}</AccordionContent>
                                                    </AccordionItem>
                                                ))}
                                            </Accordion>
                                        </div>
                                    </div>
                                </CarouselItem>
                            );
                        })}
                    </CarouselContent>

                    <div className="mt-8 flex items-center justify-center gap-3 md:justify-end">
                        <CarouselPrevious className="border-theme text-theme static cursor-pointer disabled:opacity-50" />
                        <CarouselNext className="border-theme text-theme static cursor-pointer disabled:opacity-50" />
                    </div>
                </Carousel>
            </div>
        </Section>
    );
}
