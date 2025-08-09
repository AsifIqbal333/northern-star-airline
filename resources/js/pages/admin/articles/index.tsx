import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DataTable } from '@/components/ui/data-table';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useFilteredSearch } from '@/hooks/use-filtered-filter';
import AppLayout from '@/layouts/app-layout';
import { articleTypes } from '@/lib/data';
import { type BreadcrumbItem } from '@/types';
import { Article } from '@/types/database';
import { Head, Link } from '@inertiajs/react';
import { useState } from 'react';
import { columns } from './columns';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Articles',
        href: route('admin.articles.index'),
    },
];

export default function Articles({ articles }: { articles: Article[] }) {
    const [search, setSearch] = useState('');
    const [type, setType] = useState('');

    // Filter data based on the search query
    const filteredData = useFilteredSearch(articles, search, type !== 'all' ? type : '');

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Articles" />

            {/* flex h-full flex-1 flex-col gap-6  */}
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="capitalize">Articles</CardTitle>
                            <Link href={route('admin.articles.create')}>
                                <Button variant={'theme'}>Add New</Button>
                            </Link>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="flex items-center justify-between gap-2">
                            <Input
                                type="search"
                                placeholder="Search"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="my-3 w-full"
                            />
                            <Select value={type} onValueChange={setType}>
                                <SelectTrigger className="max-w-64">
                                    <SelectValue placeholder="Filter by type" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectLabel>Types</SelectLabel>
                                        <SelectItem value="all">ALL</SelectItem>
                                        {articleTypes.map((item) => (
                                            <SelectItem key={item.value} value={item.value}>
                                                {item.en}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </div>

                        <DataTable columns={columns} data={filteredData} className="rounded-none border-0" tableHeadClassName="bg-muted/50" />
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
