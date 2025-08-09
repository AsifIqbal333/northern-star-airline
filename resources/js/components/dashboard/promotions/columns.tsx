'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { Switch } from '@/components/ui/switch';
import { AMOUNT, COUPON, PERCENTAGE } from '@/constants/promotion-types';
import { cn, formatToTwoDigits } from '@/lib/utils';
import { Promotion } from '@/types/database';
import { Link, router } from '@inertiajs/react';
import { ColumnDef } from '@tanstack/react-table';
import { isPast } from 'date-fns';
import { MoreHorizontal, Pencil, Trash2 } from 'lucide-react';

function handleDelete(id: number) {
    if (confirm('Are you sure to delete?')) {
        router.delete(route('admin.promotions.destroy', id), {
            preserveScroll: true,
            onSuccess: () => {},
        });
    }
}

function handleChangeStatus(id: number) {
    router.post(route('admin.promotions.status', id), {
        preserveScroll: true,
    });
}

const formatDateOptions = {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
    // timeZone: 'Asia/Karachi',
} as const;

const formattedDiscountAmount = (type: string, value: number) => {
    switch (type) {
        case COUPON:
        case PERCENTAGE:
            return `${formatToTwoDigits(value)}%`;
        case AMOUNT:
            return `$${formatToTwoDigits(value)}`;
        default:
            return value;
    }
};

const statusVarient = (active: boolean, endDate: Date) => {
    if (!active) {
        return 'secondary';
    }

    if (isPast(endDate)) {
        return 'destructive';
    }

    return 'outline';
};

const promotionStatus = (active: boolean, endDate: Date) => {
    if (isPast(endDate)) {
        return 'Expired';
    }

    if (!active) {
        return 'Disabled';
    }

    return 'Active';
};

export const columns: ColumnDef<Promotion>[] = [
    {
        accessorKey: 'name',
        header: 'Name',
        cell: ({ row }) => {
            return <div className="capitalize">{row.original.name.en}</div>;
        },
    },
    {
        accessorKey: 'type',
        header: 'Type',
        cell: ({ row }) => {
            return <div className="capitalize">{row.original.type}</div>;
        },
    },
    {
        accessorKey: 'startDate',
        header: 'Start Date',
        cell: ({ row }) => {
            return <span>{new Date(row.original.start_date!).toLocaleString('en-US', formatDateOptions)}</span>;
        },
    },
    {
        accessorKey: 'endDate',
        header: 'End Date',
        cell: ({ row }) => {
            return <span>{new Date(row.original.end_date!).toLocaleString('en-US', formatDateOptions)}</span>;
        },
    },
    {
        accessorKey: 'discountAmount',
        header: 'Discount Amount',
        cell: ({ row }) => {
            return <span>{formattedDiscountAmount(row.original.type, row.original.value)}</span>;
        },
    },
    {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => {
            const varient = statusVarient(row.original.active, new Date(row.original.end_date!));
            return (
                <Badge variant={varient} className={cn(varient === 'outline' && 'bg-green-400 text-white')}>
                    {promotionStatus(row.original.active, new Date(row.original.end_date!))}
                </Badge>
            );
        },
    },
    {
        accessorKey: 'active',
        header: 'Active',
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
                                href={route('admin.promotions.edit', row.original.id)}
                                className="flex cursor-pointer items-center gap-2 text-blue-500 focus:bg-transparent focus:text-blue-500"
                            >
                                <Pencil size={16} className="text-blue-500" />
                                <span>Edit</span>
                            </Link>
                        </DropdownMenuItem>

                        <DropdownMenuItem className="cursor-pointer focus:bg-transparent focus:text-red-500">
                            <span
                                onClick={() => handleDelete(row.original.id)}
                                className="flex cursor-pointer items-center gap-2 text-red-500 focus:bg-transparent focus:text-red-500"
                            >
                                <Trash2 size={16} className="text-red-500" />
                                <span>Delete</span>
                            </span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            );
        },
    },
];
