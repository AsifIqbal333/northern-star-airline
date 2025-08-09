import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DataTable } from '@/components/ui/data-table';
import { Input } from '@/components/ui/input';
import { useFilteredSearch } from '@/hooks/use-filtered-filter';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Car } from '@/types/database';
import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import { columns } from './columns';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Rental Cars',
        href: route('admin.cars.index'),
    },
];

export default function Cars({ cars }: { cars: Car[] }) {
    const [search, setSearch] = useState('');

    // Filter data based on the search query
    const filteredData = useFilteredSearch(cars, search);

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Rental Cars" />

            {/* flex h-full flex-1 flex-col gap-6  */}
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="capitalize">Rental Cars</CardTitle>
                            <Link href={route('admin.cars.create')}>
                                <Button variant={'theme'}>Add New</Button>
                            </Link>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <Input
                            type="search"
                            placeholder="Search"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="my-3 w-full"
                        />
                        <DataTable columns={columns} data={filteredData} className="rounded-none border-0" tableHeadClassName="bg-muted/50" />
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
