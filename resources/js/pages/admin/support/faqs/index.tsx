import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { DataTable } from '@/components/ui/data-table';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import AppLayout from '@/layouts/app-layout';
import { SuuportPage, type BreadcrumbItem } from '@/types';
import { FAQ } from '@/types/database';
import { Head, Link, router, usePage } from '@inertiajs/react';
import { ColumnDef } from '@tanstack/react-table';
import { CircleX, MoreHorizontal, Pencil } from 'lucide-react';
import { useMemo, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Support',
        href: route('admin.supports.index'),
    },
    {
        title: 'FAQs',
        href: route('admin.faqs.index'),
    },
];
export default function FAQs() {
    const { faqs } = usePage<SuuportPage>().props;

    const [search, setSearch] = useState('');

    // Filter data based on the search query
    const filteredData = useMemo(
        () => faqs.filter((row) => Object.values(row).some((value) => String(value).toLowerCase().includes(search.toLowerCase()))),
        [search, faqs],
    );

    function handleDelete(id: string) {
        if (confirm('Are you sure to delete?')) {
            router.delete(route('admin.faqs.destroy', id));
        }
    }

    const columns: ColumnDef<FAQ>[] = [
        {
            accessorKey: 'type',
            header: 'Type',
        },
        {
            accessorKey: 'question',
            header: 'Question',
        },
        {
            accessorKey: 'answer',
            header: 'Answer',
        },
        {
            id: 'actions',
            cell: ({ row }) => {
                return (
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="ghost" className="h-8 w-8 p-0">
                                <span className="sr-only">Open menu</span>
                                <MoreHorizontal className="h-4 w-4" />
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuItem className="cursor-pointer focus:bg-transparent focus:text-blue-500">
                                <Link
                                    href={route('admin.faqs.edit', row.original.id)}
                                    className="flex w-full cursor-pointer items-center gap-2 text-blue-500 focus:bg-transparent focus:text-blue-500"
                                >
                                    <Pencil size={16} className="text-blue-500" />
                                    <span>Edit</span>
                                </Link>
                            </DropdownMenuItem>

                            <DropdownMenuItem className="cursor-pointer focus:bg-transparent focus:text-red-500">
                                <span
                                    className="flex w-full cursor-pointer items-center gap-2 text-red-500 focus:bg-transparent focus:text-red-500"
                                    onClick={() => handleDelete(row.original.id)}
                                >
                                    <CircleX size={16} className="text-red-500" />
                                    <span>Delete</span>
                                </span>
                                {/* <Link
                                    href={route('admin.faqs.destroy', row.original.id)}
                                    className="flex w-full cursor-pointer items-center gap-2 text-red-500 focus:bg-transparent focus:text-red-500"
                                    method="delete"
                                    as="button"
                                >
                                    <CircleX size={16} className="text-red-500" />
                                    <span>Delete</span>
                                </Link> */}
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                );
            },
        },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="FAQs" />

            {/* flex h-full flex-1 flex-col gap-6  */}
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle className="capitalize">FAQs</CardTitle>
                            <Link href={route('admin.faqs.create')}>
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
