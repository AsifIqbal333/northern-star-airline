import Transactions from '@/components/dashboard/transactions';
import AppLayout from '@/layouts/app-layout';
import { transactions } from '@/lib/data';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Finances',
        href: route('vendor.finances.index'),
    },
];

export default function FinancePage() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Finances" />

            {/* flex h-full flex-1 flex-col gap-6  */}
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <Transactions transactions={transactions} />
            </div>
        </AppLayout>
    );
}
