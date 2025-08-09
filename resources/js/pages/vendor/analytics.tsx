import FigureCard from '@/components/dashboard/figure-card';
import PerformanceBarChart from '@/components/dashboard/performance-bar-chart';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Analytics & Reporting',
        href: route('vendor.analytics.index'),
    },
];

export default function Analytics() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Analytics & Reporting" />

            {/* flex h-full flex-1 flex-col gap-6  */}
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <Card className="w-full">
                    <CardHeader>
                        <div className="flex flex-col gap-4 md:flex-row md:justify-between md:gap-0">
                            <CardTitle className="text-lg font-medium">Top Performing Products/Services</CardTitle>
                            <Button variant={'theme'} className="capitalize">
                                Download report
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="mt-4">
                        <div className="h-96 w-full">
                            <PerformanceBarChart />
                        </div>
                        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
                            <FigureCard className="bg-[#E8F8F5]" title="Highest revenue product" description="Product A" figure="$400 revenue" />
                            <FigureCard className="bg-[#FDEBD0]" title="most units sold" description="Product A" figure="200 units" />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
