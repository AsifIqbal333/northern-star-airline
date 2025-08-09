import Heading from '@/components/heading';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { FAQS } from '@/types/database';
import { Link } from '@inertiajs/react';

interface PageProps {
    supportFaqs: FAQS[];
    isAdmin?: boolean;
}

export default function Supports({ supportFaqs, isAdmin = false }: PageProps) {
    return (
        <>
            <Card className="w-full">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-lg font-medium capitalize">frequently asked questions</CardTitle>
                        {isAdmin && (
                            <Link href={route('admin.faqs.index')}>
                                <Button variant={'theme'}>Manage</Button>
                            </Link>
                        )}
                    </div>
                </CardHeader>
                <CardContent className="">
                    <Carousel
                        opts={{
                            align: 'start',
                        }}
                        className="w-full"
                    >
                        <CarouselContent className="gap-5">
                            {supportFaqs.map((item, index) => {
                                return (
                                    <CarouselItem key={index} className="bg-theme-gray-light mx-auto max-w-xl rounded-lg p-8">
                                        <div className="flex w-full flex-col items-start gap-5">
                                            <Badge className="bg-theme-purple text-theme-gray p-3 uppercase">{item.type}</Badge>
                                            <div className="w-full">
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
                </CardContent>
            </Card>

            <Card className="w-full">
                <CardContent className="">
                    <div className="flex items-center justify-between">
                        <Heading
                            title="live chat support"
                            description="Need quick assistance? Start a live chat with our support team to resolve your queries in real time."
                            className="mb-0"
                        />
                        <Button variant={'theme'} className="capitalize">
                            start chat
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <Card className="w-full">
                <CardContent className="">
                    <div className="flex items-center justify-between">
                        <Heading
                            title="Submit a Support Ticket"
                            description="For detailed issues or requests, submit a support ticket, and our team will respond within 24–48 hours."
                            className="mb-0"
                        />
                        <Button variant={'theme'} className="capitalize">
                            submit ticket
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </>
    );
}
