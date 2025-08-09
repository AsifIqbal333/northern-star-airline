import ContentBlock from '@/components/dashboard/content-block';
import MediaCard from '@/components/dashboard/media-card';
import { Card, CardContent } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { CorporateArticle } from '@/types/database';
import { Head } from '@inertiajs/react';

export default function Page({ item }: { item: CorporateArticle }) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: item.title,
            href: route('corporate.investor-relations'),
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={item.title} />

            {/* flex h-full flex-1 flex-col gap-6  */}
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <Card className="mx-auto w-full rounded-lg bg-white shadow-sm">
                    <CardContent className="">
                        <MediaCard item={item} />
                        {/* <p className="text-theme-gray/80 pt-5 pb-5 text-sm">
                            Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic
                            planning, operational excellence, and unwavering commitment to our customers. This success highlights our continuous
                            efforts to innovate and expand in a competitive market.
                        </p> */}
                        {item.sections.map((section) => (
                            <>
                                <hr className="" />
                                <ContentBlock key={section.id} section={section} />
                            </>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
