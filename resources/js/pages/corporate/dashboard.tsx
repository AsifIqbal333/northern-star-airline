import Communications from '@/components/dashboard/corporate/communications';
import FinanceReport from '@/components/dashboard/corporate/finance-report';
import GovernanceDocuments from '@/components/dashboard/corporate/governance-documents';
import NotificationsPanel from '@/components/dashboard/notifications-panel';
import UserProgressCard from '@/components/dashboard/user-progresed-card';
import AppLayout from '@/layouts/app-layout';
import { notifications } from '@/lib/data';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { CorporateArticle, CorporateDocument } from '@/types/database';
import { Head, usePage } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: route('corporate.dashboard'),
    },
];

interface PageProps extends SharedData {
    documents: CorporateDocument[];
    communications: CorporateArticle[];
}

export default function Dashboard() {
    const { auth, documents, communications } = usePage<PageProps>().props;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <div className="grid-col-1 grid gap-6 lg:grid-cols-2">
                    <div className="flex flex-col gap-4">
                        <UserProgressCard user={auth.user} btnText="Add A New Product" btnLink="#" />
                    </div>
                    <NotificationsPanel notifications={notifications.slice(0, 1)} viewAllLink="#" />
                </div>

                <GovernanceDocuments documents={documents} />
                <FinanceReport />
                <Communications articles={communications} />
            </div>
        </AppLayout>
    );
}
