import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { DataTable } from '@/components/ui/data-table';
import { Input } from '@/components/ui/input';
import { useFilteredSearch } from '@/hooks/use-filtered-filter';
import { ProductCategory } from '@/types/database';
import { Link } from '@inertiajs/react';
import { useState } from 'react';
import { columns } from './columns';

interface PageProps {
    categories: ProductCategory[];
    role?: 'admin' | 'vendor';
}

export default function Categories({ categories, role = 'vendor' }: PageProps) {
    const [search, setSearch] = useState('');

    // Filter data based on the search query
    const filteredData = useFilteredSearch(categories, search);
    return (
        <Card>
            <CardHeader className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <Heading title="categories" description="Create and manage your product categories" className="mb-0" />
                    <Link href={route(`${role}.products.categories.create`)}>
                        <Button variant={'theme'} className="capitalize">
                            Add Category
                        </Button>
                    </Link>
                </div>
            </CardHeader>
            <CardContent>
                <Input type="search" placeholder="Search" value={search} onChange={(e) => setSearch(e.target.value)} className="my-3 w-full" />
                <DataTable columns={columns} data={filteredData} className="rounded-none border-0" tableHeadClassName="bg-muted/50" />
            </CardContent>
        </Card>
    );
}
