import Heading from '@/components/heading';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { DataTable } from '@/components/ui/data-table';
import { Input } from '@/components/ui/input';
import { useFilteredSearch } from '@/hooks/use-filtered-filter';
import { Promotion } from '@/types/database';
import { Link } from '@inertiajs/react';
import { useState } from 'react';
import { columns } from './columns';

interface PageProps {
    promotions: Promotion[];
    role?: 'admin' | 'vendor';
}

export default function Promotions({ promotions, role = 'vendor' }: PageProps) {
    const [search, setSearch] = useState('');

    // Filter data based on the search query
    const filteredData = useFilteredSearch(promotions, search);
    return (
        <Card>
            <CardHeader className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <Heading
                        title="boost sales with promotions"
                        description="Create and manage your promotional campaigns to attract more customers and increase your revenue."
                        className="mb-0"
                    />
                    <Link href={route(`${role}.promotions.create`)}>
                        <Button variant={'theme'} className="capitalize">
                            Add new promotion
                        </Button>
                    </Link>
                </div>
                {/* <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-theme-gray mb-0.5 text-lg font-medium capitalize">current promotions & discounts</h3>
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
