import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { CorporateDocument } from '@/types/database';
import { Link } from '@inertiajs/react';
import UploadDocumentCard from '../upload-document-card';

export default function GovernanceDocuments({ documents, className }: { documents: CorporateDocument[]; className?: string }) {
    return (
        <Card className={cn('mx-auto w-full rounded-lg bg-white shadow-sm', className)}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div>
                    <CardTitle className="text-theme-gray mb-2 text-lg font-semibold capitalize md:text-xl">governance documents</CardTitle>
                    <p className="text-sm text-gray-500">These documents are updated quarterly.</p>
                </div>
                <Link href={route('corporate.documents.index')} className="text-theme font-semibold">
                    View all
                </Link>
            </CardHeader>
            <CardContent className="">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4">
                    {documents.map((document) => (
                        <UploadDocumentCard key={document.id} document={document} />
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
