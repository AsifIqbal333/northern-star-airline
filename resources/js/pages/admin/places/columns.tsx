'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Switch } from '@/components/ui/switch';
import { Place } from '@/types/database';
import { Link, router } from '@inertiajs/react';
import { ColumnDef } from '@tanstack/react-table';
import { CircleX, MoreHorizontal, Pencil } from 'lucide-react';

function handleDelete(id: number) {
    if (confirm('Are you sure to delete?')) {
        router.delete(route('admin.places.destroy', id));
    }
}

function handleChangeStatus(id: number) {
    router.post(route('admin.places.status', id), {
        preserveScroll: true,
    });
}

export const columns: ColumnDef<Place>[] = [
    {
        accessorKey: 'thumbnail_image',
        header: 'Image',
        cell: ({ row }) => {
            // return <img src={row.original.hero_image} alt={row.original.title} className="h-10 w-10 rounded-full object-contain" />;
            return (
                <Avatar>
                    <AvatarImage src={row.original.thumbnail_image} alt={row.original.title.en} />
                    <AvatarFallback>IM</AvatarFallback>
                </Avatar>
            );
        },
    },
    {
        accessorKey: 'type',
        header: 'Type',
        cell: ({ row }) => {
            return <span>{row.original.type}</span>;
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
            if (row.original.status === 'draft') {
                return (
                    <Badge variant="secondary" className="capitalize">
                        {row.original.status}
                    </Badge>
                );
            } else {
                return (
                    <Badge variant="secondary" className="bg-blue-500 text-white capitalize dark:bg-blue-600">
                        {row.original.status}
                    </Badge>
                );
            }
        },
    },
    {
        accessorKey: 'updateStatus',
        header: 'Update Status',
        cell: ({ row }) => {
            return <Switch checked={row.original.status === 'published'} onCheckedChange={() => handleChangeStatus(row.original.id)} />;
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
                                href={route('admin.places.edit', row.original.id)}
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
