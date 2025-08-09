import Communications from '@/components/dashboard/corporate/communications';
import MonthlyRevenueChart from '@/components/dashboard/corporate/monthly-reveue-chart';
import StatCard from '@/components/dashboard/stat-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import { type BreadcrumbItem } from '@/types';
import { CorporateArticle } from '@/types/database';
import { Head, Link } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Investor Relations',
        href: route('corporate.investor-relations'),
    },
];

interface PageProps {
    investments: CorporateArticle[];
    communications: CorporateArticle[];
}

export default function InvestorRelations({ investments, communications }: PageProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Investor Relations" />

            {/* flex h-full flex-1 flex-col gap-6  */}
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    <MonthlyRevenueChart />
                    <div className="flex flex-col gap-4">
                        <StatCard value="$5.3M" description="current quarter revnue" className="bg-theme-purple px-5" />
                        <StatCard value="$2.5M" description="expenses to date" className="bg-theme-orange px-5" />
                        <Button variant={'theme'} size={'lg'}>
                            Download Anual Report
                        </Button>
                    </div>
                </div>
                <InvestmentOpportunities investments={investments} />
                <Communications articles={communications} />
            </div>
        </AppLayout>
    );
}

function InvestmentOpportunities({ investments: investmentOpportunities, className }: { investments: CorporateArticle[]; className?: string }) {
    return (
        <Card className={cn('mx-auto w-full rounded-lg bg-white shadow-sm', className)}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div>
                    <CardTitle className="text-theme-gray text-lg font-semibold capitalize md:text-xl">investment opportunities</CardTitle>
                    <CardDescription>check out where to invest.</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4">
                    {investmentOpportunities.map((investment) => (
                        <InvestmentOpportunityCard key={investment.id} investment={investment} />
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}

function InvestmentOpportunityCard({ investment }: { investment: CorporateArticle }) {
    return (
        <div className="bg-theme-purple grid gap-1 rounded-lg p-3">
            <img src={investment.thumbnail} alt={investment.title} className="h-32 w-full rounded object-cover" />
            <h3 className="text-base font-medium capitalize">{investment.title}</h3>
            <p className="text-sm font-medium text-green-500">ROI {investment.roi}%</p>
            <Link href={route('corporate.investment-opportunities.show', investment.slug)} className="text-theme font-medium">
                Read more
            </Link>
        </div>
    );
}
