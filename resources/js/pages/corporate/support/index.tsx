import Supports from '@/components/dashboard/supports';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { FAQS } from '@/types/database';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Support',
        href: route('corporate.supports.index'),
    },
];

export default function Support({ faqs }: { faqs: FAQS[] }) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Support" />

            {/* flex h-full flex-1 flex-col gap-6  */}
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <Supports supportFaqs={faqs} />
            </div>
        </AppLayout>
    );
}
