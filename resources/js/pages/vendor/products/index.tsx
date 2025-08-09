import Products from '@/components/dashboard/products';
import Promotions from '@/components/dashboard/promotions';
import AppLayout from '@/layouts/app-layout';
import { products, promotions } from '@/lib/data';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Products & Services',
        href: route('vendor.products.index'),
    },
];

export default function ProductServices() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Products & Services" />

            {/* flex h-full flex-1 flex-col gap-6  */}
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <Products products={products} />
                <Promotions promotions={promotions} />
            </div>
        </AppLayout>
    );
}
