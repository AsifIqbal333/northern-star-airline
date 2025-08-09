import UploadDocumentCard from '@/components/dashboard/upload-document-card';
import { Card, CardContent } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { CorporateDocument } from '@/types/database';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Governance Documents',
        href: route('corporate.documents.index'),
    },
];

export default function GovernanceDocuments({ documents }: { documents: CorporateDocument[] }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Governance Documents" />
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <Card className="mx-auto w-full rounded-lg bg-white shadow-sm">
                    <CardContent>
                        <div className="mb-5">
                            <h3 className="text-theme-gray mb-2 text-lg font-semibold capitalize md:text-xl">Governance Documents</h3>
                            <p className="text-sm text-gray-500">These documents are updated quarterly.</p>
                        </div>
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
                            {documents.map((document) => (
                                <UploadDocumentCard key={document.id} document={document} />
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}

// function Documents({ title, description, documents }: { title: string; description?: string; documents: UploadDocument[] }) {
//     return (
//         <div>
//             <div className="mb-5">
//                 <h3 className="text-theme-gray mb-2 text-lg font-semibold capitalize md:text-xl">{title}</h3>
//                 {description && <p className="text-sm text-gray-500">{description}</p>}
//             </div>
//             <div className="w-full">
//                 <Carousel
//                     opts={{
//                         align: 'start',
//                     }}
//                     className="w-full"
//                 >
//                     <CarouselContent className="">
//                         {documents.map((document) => {
//                             return (
//                                 <CarouselItem key={document.id} className="md:basis-1/2 lg:basis-1/4">
//                                     <UploadDocumentCard key={document.id} document={document} />
//                                 </CarouselItem>
//                             );
//                         })}
//                     </CarouselContent>
//                     <div className="mt-8 flex items-center justify-center gap-3 md:justify-end">
//                         <CarouselPrevious className="border-theme text-theme hover:text-theme-blue static cursor-pointer disabled:opacity-50" />
//                         <CarouselNext className="border-theme text-theme hover:text-theme-blue static cursor-pointer disabled:opacity-50" />
//                     </div>
//                 </Carousel>
//             </div>
//         </div>
//     );
// }
