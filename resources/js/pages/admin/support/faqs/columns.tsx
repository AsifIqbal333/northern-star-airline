'use client';

import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { FAQ } from '@/types/database';
import { Link, router } from '@inertiajs/react';
import { ColumnDef } from '@tanstack/react-table';
import { CircleX, MoreHorizontal, Pencil } from 'lucide-react';

function handleDelete(id: string) {
    if (confirm('Are you sure to delete?')) {
        router.delete(route('admin.faqs.destroy', id), {
            preserveScroll: true,
            onSuccess: () => {},
        });
    }
}

export const columns: ColumnDef<FAQ>[] = [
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
