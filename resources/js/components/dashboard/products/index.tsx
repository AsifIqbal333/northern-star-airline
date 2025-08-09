import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { DataTable } from '@/components/ui/data-table';
import { Input } from '@/components/ui/input';
import { useFilteredSearch } from '@/hooks/use-filtered-filter';
import { Product } from '@/types/database';
import { Link } from '@inertiajs/react';
import { useState } from 'react';
import { columns } from './columns';

interface PageProps {
    products: Product[];
    role?: 'admin' | 'vendor';
}
export default function Products({ products, role = 'vendor' }: PageProps) {
    const [search, setSearch] = useState('');

    // Filter data based on the search query
    const filteredData = useFilteredSearch(products, search);
    return (
        <Card>
            <CardHeader className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <Heading
                        title="manage your products effortlessly"
                        description="View and update your products, services, and availability. Add new offerings with just one click!"
                        className="mb-0"
                    />
                    <Link href={route(`${role}.products.create`)}>
                        <Button variant={'theme'} className="capitalize">
                            Add new product
                        </Button>
                    </Link>
                </div>
                {/* <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-theme-gray mb-0.5 text-lg font-medium capitalize">current listings overview</h3>
                    <Link href={route('vendor.profile.edit')} className="text-theme">
                        View all
                    </Link>
                </div> */}
            </CardHeader>
            <CardContent>
                <Input type="search" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} className="my-3 w-full" />
                <DataTable columns={columns} data={filteredData} className="rounded-none border-0" tableHeadClassName="bg-muted/50" />
            </CardContent>
        </Card>
    );
}
