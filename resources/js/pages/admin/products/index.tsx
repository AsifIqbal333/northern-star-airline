import Categories from '@/components/dashboard/categories';
import Products from '@/components/dashboard/products';
import Promotions from '@/components/dashboard/promotions';
import AppLayout from '@/layouts/app-layout';
import { SharedData, type BreadcrumbItem } from '@/types';
import { Product, ProductCategory, Promotion } from '@/types/database';
import { Head, usePage } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Products & Services',
        href: route('admin.products.index'),
    },
];

interface PageProps extends SharedData {
    products: Product[];
    categories: ProductCategory[];
    promotions: Promotion[];
}

export default function ProductServices() {
    const { products, categories, promotions } = usePage<PageProps>().props;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Products & Services" />

            {/* flex h-full flex-1 flex-col gap-6  */}
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <Products products={products} role="admin" />
                <Categories categories={categories} role="admin" />
                <Promotions promotions={promotions} role="admin" />
            </div>
        </AppLayout>
    );
}
