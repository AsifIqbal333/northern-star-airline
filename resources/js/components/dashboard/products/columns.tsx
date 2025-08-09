'use client';

import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Switch } from '@/components/ui/switch';
import { Product } from '@/types/database';
import { Link, router } from '@inertiajs/react';
import { ColumnDef } from '@tanstack/react-table';
import { MoreHorizontal, Pencil } from 'lucide-react';

// function handleDelete(id: number) {
//     if (confirm('Are you sure to delete?')) {
//         router.delete(route('admin.products.destroy', id), {
//             preserveScroll: true,
//             onSuccess: () => {},
//         });
//     }
// }

function handleChangeStatus(id: number) {
    router.post(route('admin.products.status', id), {
        preserveScroll: true,
    });
}

export const columns: ColumnDef<Product>[] = [
    {
        accessorKey: 'image',
        header: 'Image',
        cell: ({ row }) => {
            return (
                <div className="h-10 w-10">
                    <img src={row.original.thumbnail} alt={row.original.name.en} className="h-full w-full object-contain" />
                </div>
            );
        },
    },
    {
        accessorKey: 'name',
        header: 'Name',
        cell: ({ row }) => {
            return <span className="capitalize">{row.original.name.en}</span>;
        },
    },
    {
        accessorKey: 'categories',
        header: 'Categories',
        cell: ({ row }) => {
            return <span>{row.original.categories.map((item) => item.name.en).join(',')}</span>;
        },
    },
    // {
    //     accessorKey: 'price',
    //     header: 'Price',
    //     cell: ({ row }) => {
    //         const amount = parseFloat(row.getValue('price'));
    //         const formatted = new Intl.NumberFormat('en-US', {
    //             style: 'currency',
    //             currency: 'USD',
    //         }).format(amount);

    //         return <div className="">{formatted}</div>;
    //     },
    // },
    {
        accessorKey: 'stock',
        header: 'Stock/Availability',
        cell: ({ row }) => {
            return <span>{row.original.stock} available</span>;
        },
    },
    {
        accessorKey: 'status',
        header: 'Status',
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
                                href={route('admin.products.edit', row.original.id)}
                                className="flex cursor-pointer items-center gap-2 text-blue-500 focus:bg-transparent focus:text-blue-500"
                            >
                                <Pencil size={16} className="text-blue-500" />
                                <span>Edit</span>
                            </Link>
                        </DropdownMenuItem>

                        {/* <DropdownMenuItem className="cursor-pointer focus:bg-transparent focus:text-red-500">
                            <span
                                onClick={() => handleDelete(row.original.id)}
                                className="flex cursor-pointer items-center gap-2 text-red-500 focus:bg-transparent focus:text-red-500"
                            >
                                <Trash2 size={16} className="text-red-500" />
                                <span>Delete</span>
                            </span>
                        </DropdownMenuItem> */}
                    </DropdownMenuContent>
                </DropdownMenu>
            );
        },
    },
];
