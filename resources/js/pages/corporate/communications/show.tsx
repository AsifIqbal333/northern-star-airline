import ContentBlock from '@/components/dashboard/content-block';
import { Card, CardContent } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { CorporateArticle } from '@/types/database';
import { Head } from '@inertiajs/react';

export default function CommunicationDetail({ item }: { item: CorporateArticle }) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: item.title,
            href: route('corporate.dashboard'),
        },
    ];
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={item.title} />
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <Card className="mx-auto w-full rounded-lg bg-white shadow-sm">
                    <CardContent className="">
                        <div className="mb-5 flex items-center justify-between">
                            <h3 className="text-theme-gray text-base font-semibold capitalize">{item.title}</h3>
                            {/* <Button variant={'theme'} size={'sm'} className="px-5">
                                Download PDF
                            </Button> */}
                        </div>
                        <p className="text-theme-gray/80 pb-5 text-sm">{item.excerpt}</p>
                        {item.sections.map((section) => (
                            <>
                                <hr className="" />
                                <ContentBlock key={section.id} section={section} className="pt-0" />
                            </>
                        ))}
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
