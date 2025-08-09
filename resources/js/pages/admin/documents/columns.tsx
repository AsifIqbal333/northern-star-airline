'use client';

import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Switch } from '@/components/ui/switch';
import { documentTypes } from '@/lib/data';
import { Document } from '@/types/database';
import { Link, router } from '@inertiajs/react';
import { ColumnDef } from '@tanstack/react-table';
import { CircleX, Download, MoreHorizontal, Pencil } from 'lucide-react';

function handleDelete(id: number) {
    if (confirm('Are you sure to delete?')) {
        router.delete(route('admin.documents.destroy', id));
    }
}

function handleChangeStatus(id: number) {
    router.post(route('admin.documents.status', id), {
        preserveScroll: true,
    });
}

export const columns: ColumnDef<Document>[] = [
    {
        accessorKey: 'type',
        header: 'Type',
        cell: ({ row }) => {
            const type = documentTypes.find((item) => item.value === row.original.type);
            return <span className="capitalize">{type?.en}</span>;
        },
    },
    {
        accessorKey: 'title',
        header: 'Title',
        cell: ({ row }) => {
            return <span className="capitalize">{row.original.title.en}</span>;
        },
    },
    {
        accessorKey: 'download',
        header: 'Downlaod',
        cell: ({ row }) => {
            return (
                <a href={row.original.file} download>
                    <Download size={20} className="text-blue-500" />
                </a>
            );
        },
    },
    {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => {
            return <Switch checked={row.original.status} onCheckedChange={() => handleChangeStatus(row.original.id)} />;
        },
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
                                href={route('admin.documents.edit', row.original.id)}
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
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            );
        },
    },
];
