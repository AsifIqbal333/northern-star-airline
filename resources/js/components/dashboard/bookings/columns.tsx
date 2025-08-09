'use client';

import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { Booking, BookingStatus } from '@/types/global';
import { Link } from '@inertiajs/react';
import { ColumnDef } from '@tanstack/react-table';
import { CircleCheck, CircleX, MoreHorizontal } from 'lucide-react';

const statusColor = (status: BookingStatus) => {
    let color = '';
    switch (status) {
        case 'Confirmed':
            color = 'text-green-500';
            break;

        case 'Awaiting payment':
            color = 'text-yellow-500';
            break;
        case 'Pending':
            color = 'text-blue-500';
            break;
        case 'Cancelled':
            color = 'text-red-500';
            break;

        default:
            color = 'text-green-500';
            break;
    }

    return color;
};
export const columns: ColumnDef<Booking>[] = [
    {
        accessorKey: 'id',
        header: 'Booking ID',
    },
    {
        accessorKey: 'service',
        header: 'Product/Service',
    },
    {
        accessorKey: 'date',
        header: 'Date',
    },
    {
        accessorKey: 'amount',
        header: 'Amount',
        cell: ({ row }) => {
            const amount = parseFloat(row.getValue('amount'));
            const formatted = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
            }).format(amount);

            return <div className="">{formatted}</div>;
        },
    },
    {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => {
            return <div className={cn('capitalize', statusColor(row.original.status))}>{row.original.status}</div>;
        },
    },
    {
        id: 'actions',
        cell: () => {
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
                                href={'#'}
                                className="flex cursor-pointer items-center gap-2 text-blue-500 focus:bg-transparent focus:text-blue-500"
                            >
                                <CircleCheck size={16} className="text-blue-500" />
                                <span>Confirm</span>
                            </Link>
                        </DropdownMenuItem>

                        <DropdownMenuItem className="cursor-pointer focus:bg-transparent focus:text-red-500">
                            <Link href={'#'} className="flex cursor-pointer items-center gap-2 text-red-500 focus:bg-transparent focus:text-red-500">
                                <CircleX size={16} className="text-red-500" />
                                <span>Cancel</span>
                            </Link>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            );
        },
    },
];
