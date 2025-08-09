import FigureCard from '@/components/dashboard/figure-card';
import PerformanceBarChart, { ProductData } from '@/components/dashboard/performance-bar-chart';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { formatCurrency } from '@/lib/utils';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Analytics & Reporting',
        href: route('admin.analytics.index'),
    },
];

export default function Analytics({ topCombined }: { topCombined: ProductData[] }) {
    const maxOrdersItem = topCombined.reduce((max, item) => (item.orders > max.orders ? item : max));
    const maxRevenueItem = topCombined.reduce((max, item) => (item.value1 > max.value1 ? item : max));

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
                            <PerformanceBarChart data={topCombined} />
                        </div>
                        <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
                            <FigureCard
                                className="bg-[#E8F8F5]"
                                title="Highest revenue product"
                                description={maxRevenueItem ? maxRevenueItem.type : 'Product A'}
                                figure={`${maxRevenueItem ? formatCurrency(maxRevenueItem.value1) : '$400'} revenue`}
                            />
                            <FigureCard
                                className="bg-[#FDEBD0]"
                                title="most units sold"
                                description={maxOrdersItem ? maxOrdersItem.type : 'Product A'}
                                figure={`${maxOrdersItem ? maxOrdersItem.orders : '200'} units`}
                            />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
