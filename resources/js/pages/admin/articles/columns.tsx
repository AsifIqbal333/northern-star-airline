'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Switch } from '@/components/ui/switch';
import { articleTypes } from '@/lib/data';
import { Article } from '@/types/database';
import { Link, router } from '@inertiajs/react';
import { ColumnDef } from '@tanstack/react-table';
import { CircleX, MoreHorizontal, Pencil } from 'lucide-react';

function handleDelete(id: number) {
    if (confirm('Are you sure to delete?')) {
        router.delete(route('admin.articles.destroy', id));
    }
}

function handleChangeStatus(id: number) {
    router.post(route('admin.articles.status', id), {
        preserveScroll: true,
    });
}

export const columns: ColumnDef<Article>[] = [
    {
        accessorKey: 'thumbnail',
        header: 'Image',
        cell: ({ row }) => {
            return (
                <Avatar>
                    <AvatarImage src={row.original.thumbnail} alt={row.original.title.en} />
                    <AvatarFallback>
                        {row.original.type
                            .split('-')
                            .map((item) => item[0].toUpperCase())
                            .join('')}
                    </AvatarFallback>
                </Avatar>
            );
        },
    },
    {
        accessorKey: 'type',
        header: 'Type',
        cell: ({ row }) => {
            const type = articleTypes.find((item) => item.value === row.original.type);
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
                                href={route('admin.articles.edit', row.original.id)}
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
