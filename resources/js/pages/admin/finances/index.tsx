import Transactions from '@/components/dashboard/transactions';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Finances',
        href: route('admin.finances.index'),
    },
];

export default function FinancePage() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Finances" />

            {/* flex h-full flex-1 flex-col gap-6  */}
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <Transactions role="admin" />
                {/* <Refunds refundRequests={refundRequests} />
                <VendorEarning transactions={transactions} /> */}
            </div>
        </AppLayout>
    );
}
