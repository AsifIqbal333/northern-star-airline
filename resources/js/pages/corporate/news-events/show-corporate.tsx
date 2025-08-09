import ContentBlock from '@/components/dashboard/content-block';
import MediaCard from '@/components/dashboard/media-card';
import GalleryDialog from '@/components/gallery-dialog';
import { Card, CardContent } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { CorporateArticle } from '@/types/database';
import { Head } from '@inertiajs/react';
import { useState } from 'react';

export default function ShowCorporate({ item }: { item: CorporateArticle }) {
    const [openGallery, setOpenGallery] = useState(false);

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: item.title,
            href: route('corporate.investor-relations'),
        },
    ];

    const images = item.featureImages.map((image) => ({
        src: image,
        alt: item.title,
        featured: false,
    }));

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={item.title} />

            {/* flex h-full flex-1 flex-col gap-6  */}
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <Card className="mx-auto w-full rounded-lg bg-white shadow-sm">
                    <CardContent className="">
                        <MediaCard item={item} />
                        {/* <div className="mt-5 flex items-center justify-center gap-8">
                            <div className="flex items-center gap-2 text-gray-600">
                                <Calendar size={16} />
                                <span>July 14 , 2022</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                                <MessageCircle size={16} />
                                <span>Comments: 35</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                                <Folder size={16} />
                                <span>Category: Support</span>
                            </div>
                        </div> */}
                        {item.sections.map((section, index) => (
                            <>
                                <hr className="" />
                                <ContentBlock key={section.id} section={section} className={index == 0 ? 'mt-5 pb-5' : ''} />
                            </>
                        ))}
                    </CardContent>
                </Card>
            </div>

            <GalleryDialog files={images} isOpen={openGallery} onClose={() => setOpenGallery(false)} />
        </AppLayout>
    );
}
