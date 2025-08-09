import Supports from '@/components/dashboard/supports';
import AppLayout from '@/layouts/app-layout';
import { SuuportPage, type BreadcrumbItem } from '@/types';
import { Head, usePage } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Support',
        href: route('admin.supports.index'),
    },
];

export default function Support() {
    const { faqs } = usePage<SuuportPage>().props;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Support" />

            {/* flex h-full flex-1 flex-col gap-6  */}
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <Supports supportFaqs={faqs} isAdmin={true} />
            </div>
        </AppLayout>
    );
}
