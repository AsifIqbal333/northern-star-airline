import { BgGradientFull } from '@/components/bg-gradient';
import UploadDocumentCard from '@/components/dashboard/upload-document-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import { type BreadcrumbItem } from '@/types';
import { CorporateArticle, CorporateDocument } from '@/types/database';
import { Head, Link } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'News & Events',
        href: route('corporate.news-events'),
    },
];

interface PageProps {
    topStories: CorporateDocument[];
    news: CorporateArticle[];
    gatherings: CorporateArticle[];
}

export default function Events({ topStories, news, gatherings }: PageProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="News & Events" />

            {/* flex h-full flex-1 flex-col gap-6  */}
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <TopStories topStories={topStories} />
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
                    {news.map((item, index) => {
                        return (
                            <Link
                                key={item.id}
                                href={route('corporate.news-events.show', item.slug)}
                                className={index != 2 ? 'col-span-1' : 'col-span-1 xl:col-span-2'}
                            >
                                <div
                                    className={cn('relative h-48 rounded-lg bg-cover bg-center md:h-96')}
                                    style={{
                                        backgroundImage: `url(${item.thumbnail})`,
                                    }}
                                >
                                    <BgGradientFull />
                                    <div className="h-full rounded-lg p-1">
                                        <div className="flex h-[80%] items-end justify-between rounded-lg p-1 md:h-full md:p-3">
                                            <div className="z-999 w-full rounded-lg bg-white/75 p-2">
                                                <h3 className="text-base font-medium capitalize md:text-lg">{item.title}</h3>
                                                <p className="text-sm font-normal text-black/75">{item.excerpt.slice(0, 100)}..</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
                <CorporateGatherings gatherings={gatherings} />
            </div>
        </AppLayout>
    );
}

function TopStories({ topStories, className }: { topStories: CorporateDocument[]; className?: string }) {
    return (
        <Card className={cn('mx-auto w-full rounded-lg bg-white shadow-sm', className)}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div>
                    <CardTitle className="text-theme-gray text-lg font-semibold capitalize md:text-xl">top stories</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="">
                <div className="w-full">
                    <Carousel
                        opts={{
                            align: 'start',
                        }}
                        className="w-full"
                    >
                        <CarouselContent className="">
                            {topStories.map((story) => {
                                return (
                                    <CarouselItem key={story.id} className="md:basis-1/2 lg:basis-1/4">
                                        <UploadDocumentCard key={story.id} document={story} />
                                    </CarouselItem>
                                );
                            })}
                        </CarouselContent>
                        <div className="mt-8 flex items-center justify-center gap-3 md:justify-end">
                            <CarouselPrevious className="border-theme text-theme hover:text-theme-blue static cursor-pointer disabled:opacity-50" />
                            <CarouselNext className="border-theme text-theme hover:text-theme-blue static cursor-pointer disabled:opacity-50" />
                        </div>
                    </Carousel>
                </div>
            </CardContent>
        </Card>
    );
}

function CorporateGatherings({ gatherings, className }: { gatherings: CorporateArticle[]; className?: string }) {
    return (
        <Card className={cn('mx-auto w-full rounded-lg bg-white shadow-sm', className)}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div>
                    <CardTitle className="text-theme-gray text-lg font-semibold capitalize md:text-xl">corporate gatherings</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4">
                    {gatherings.map((item) => (
                        <CorporateGatheringCard key={item.id} item={item} />
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}

function CorporateGatheringCard({ item }: { item: CorporateArticle }) {
    return (
        <Link href={route('corporate.news-events.corporate-gatherings.show', item.slug)} className="bg-theme-purple grid gap-1 rounded-lg p-3">
            <img src={item.thumbnail} alt={item.title} className="h-32 w-full rounded object-cover" />
            <h3 className="text-base font-medium capitalize">{item.title}</h3>
            <p className="text-sm font-normal text-black/75">{item.excerpt.slice(0, 100)}..</p>
            {/* <div className="flex items-center gap-3 rounded-lg bg-gray-100 p-2">
                <img src={item.user.avatar} alt={item.user.name} className="h-12 w-12 rounded-lg" />
                <div className="mt-5 grid gap-1">
                    <h5 className="text-sm font-normal capitalize">{item.user.name}</h5>
                    <p className="text-xs font-normal text-black/75">{item.date}</p>
                </div>
            </div> */}
        </Link>
    );
}
