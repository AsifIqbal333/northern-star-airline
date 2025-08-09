'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Switch } from '@/components/ui/switch';
import { Car } from '@/types/database';
import { Link, router } from '@inertiajs/react';
import { ColumnDef } from '@tanstack/react-table';
import { MoreHorizontal, Pencil } from 'lucide-react';
import { CarStatusBadge } from '../../../components/car-status-badge';

// function handleDelete(id: number) {
//     if (confirm('Are you sure to delete?')) {
//         router.delete(route('admin.cars.destroy', id));
//     }
// }

function handleChangeStatus(id: number) {
    router.post(route('admin.cars.status', id), {
        preserveScroll: true,
    });
}

export const columns: ColumnDef<Car>[] = [
    {
        accessorKey: 'thumbnail',
        header: 'Thumbnail',
        cell: ({ row }) => {
            return (
                <Avatar>
                    <AvatarImage src={row.original.thumbnail!} alt={row.original.name.en} />
                    <AvatarFallback>IM</AvatarFallback>
                </Avatar>
            );
        },
    },
    {
        accessorKey: 'name',
        header: 'Name',
        cell: ({ row }) => {
            return <span>{row.original.name.en}</span>;
        },
    },
    {
        accessorKey: 'class',
        header: 'Class',
        cell: ({ row }) => {
            return <span className="capitalize">{row.original.class_type}</span>;
        },
    },
    {
        accessorKey: 'hourly_rate',
        header: 'Hourly Rate',
        cell: ({ row }) => {
            return <span className="capitalize">{row.original.hourly_rate}</span>;
        },
    },
    {
        accessorKey: 'recommended',
        header: 'Recommended',
        cell: ({ row }) => {
            return <span className="capitalize">{row.original.recommended ? 'Yes' : 'No'}</span>;
        },
    },
    {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => {
            return <CarStatusBadge status={row.original.status} />;
        },
    },
    {
        accessorKey: 'updateStatus',
        header: 'Update Status',
        cell: ({ row }) => {
            return <Switch checked={row.original.active} onCheckedChange={() => handleChangeStatus(row.original.id)} />;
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
                                href={route('admin.cars.edit', row.original.id)}
                                className="flex w-full cursor-pointer items-center gap-2 text-blue-500 focus:bg-transparent focus:text-blue-500"
                            >
                                <Pencil size={16} className="text-blue-500" />
                                <span>Edit</span>
                            </Link>
                        </DropdownMenuItem>

                        {/* <DropdownMenuItem className="cursor-pointer focus:bg-transparent focus:text-red-500">
                            <span
                                className="flex w-full cursor-pointer items-center gap-2 text-red-500 focus:bg-transparent focus:text-red-500"
                                onClick={() => handleDelete(row.original.id)}
                            >
                                <CircleX size={16} className="text-red-500" />
                                <span>Delete</span>
                            </span>
                        </DropdownMenuItem> */}
                    </DropdownMenuContent>
                </DropdownMenu>
            );
        },
    },
];
