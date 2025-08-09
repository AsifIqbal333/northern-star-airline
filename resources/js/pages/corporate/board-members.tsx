import EmploySatisfactionChart from '@/components/dashboard/corporate/employ-satisfaction-chart';
import FinanceReport from '@/components/dashboard/corporate/finance-report';
import GovernanceDocuments from '@/components/dashboard/corporate/governance-documents';
import MonthlyRevenueChart from '@/components/dashboard/corporate/monthly-reveue-chart';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { CorporateDocument } from '@/types/database';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Board Members',
        href: route('corporate.board-members.index'),
    },
];

interface PageProps {
    documents: CorporateDocument[];
}

export default function BoardMembers({ documents }: PageProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <GovernanceDocuments documents={documents} />
                <FinanceReport />

                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    <MonthlyRevenueChart />
                    <EmploySatisfactionChart />
                </div>
            </div>
        </AppLayout>
    );
}
