'use client';

import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { User, UserStatus } from '@/types';
import { Link } from '@inertiajs/react';
import { ColumnDef } from '@tanstack/react-table';
import { CircleX, MoreHorizontal, UserPen } from 'lucide-react';

const statusColor = (status: UserStatus) => {
    let color = '';
    switch (status) {
        case 'active':
            color = 'text-green-500';
            break;

        // case 'Awaiting payment':
        //     color = 'text-yellow-500';
        //     break;
        // case 'Pending':
        //     color = 'text-blue-500';
        //     break;
        case 'blocked':
            color = 'text-red-500';
            break;

        default:
            color = 'text-green-500';
            break;
    }

    return color;
};

export const vendorColumns: ColumnDef<User>[] = [
    {
        accessorKey: 'id',
        header: 'S.No',
    },
    {
        accessorKey: 'name',
        header: 'Name',
    },
    {
        accessorKey: 'email',
        header: 'Email',
    },
    {
        accessorKey: 'phone',
        header: 'Phone',
    },
    {
        accessorKey: 'totalSales',
        header: 'Total Sales',
        cell: ({ row }) => {
            const totalSales = parseFloat(row.getValue('totalSales'));
            const formatted = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
            }).format(totalSales);

            return <div className="">{formatted}</div>;
        },
    },
    {
        accessorKey: 'rating',
        header: 'Rating',
        cell: ({ row }) => {
            // @ts-expect-error rating is number
            return <div className="text-yellow-300">{row.original.rating}</div>;
        },
    },
    {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => {
            // @ts-expect-error status is string
            return <div className={cn('capitalize', statusColor(row.original.status as UserStatus))}>{row.original.status}</div>;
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
                                href={route('admin.users.edit', row.original.id)}
                                className="flex cursor-pointer items-center gap-2 text-blue-500 focus:bg-transparent focus:text-blue-500"
                            >
                                <UserPen size={16} className="text-blue-500" />
                                <span>Edit</span>
                            </Link>
                        </DropdownMenuItem>

                        <DropdownMenuItem className="cursor-pointer focus:bg-transparent focus:text-red-500">
                            <Link href={'#'} className="flex cursor-pointer items-center gap-2 text-red-500 focus:bg-transparent focus:text-red-500">
                                <CircleX size={16} className="text-red-500" />
                                <span>Delete</span>
                            </Link>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            );
        },
    },
];
