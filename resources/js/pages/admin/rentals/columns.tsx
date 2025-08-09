'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatCurrency } from '@/lib/utils';
import { Rental } from '@/types/database';
import { Link } from '@inertiajs/react';
import { ColumnDef } from '@tanstack/react-table';
import { Eye } from 'lucide-react';

const getStatusBadge = (status: string) => {
    const colors = {
        active: 'bg-blue-500',
        completed: 'bg-green-500',
        cancelled: 'bg-red-500',
    };

    return (
        // @ts-expect-error error-handled
        <Badge className={colors[status] || 'bg-gray-500'}>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>
    );
};

const getPaymentBadge = (status: string) => {
    const colors = {
        paid: 'bg-green-500',
        pending: 'bg-yellow-500',
        failed: 'bg-red-500',
    };

    return (
        // @ts-expect-error error-handled
        <Badge className={colors[status] || 'bg-gray-500'}>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>
    );
};

export const columns: ColumnDef<Rental>[] = [
    {
        accessorKey: 'customer',
        header: 'Customer',
        cell: ({ row }) => {
            return (
                <div className="flex flex-col gap-2">
                    <span className="font-medium">{row.original.user.name}</span>
                    <span className="text-sm text-gray-500">{row.original.user.email}</span>
                </div>
            );
        },
    },
    {
        accessorKey: 'car',
        header: 'Car',
        cell: ({ row }) => {
            return (
                <div className="flex flex-col gap-2">
                    <span className="font-medium">{row.original.car.name}</span>
                    <span className="text-sm text-gray-500 capitalize">{row.original.car.class_type}</span>
                </div>
            );
        },
    },
    {
        accessorKey: 'rentedPeriod',
        header: 'Rental Period',
        cell: ({ row }) => {
            return (
                <div className="flex flex-col gap-2">
                    <span className="">From: {row.original.start_date}</span>
                    <span className="">To: {row.original.end_date}</span>
                    <span className="text-gray-500">{row.original.total_hours} hours</span>
                </div>
            );
        },
    },
    {
        accessorKey: 'amount',
        header: 'Amount',
        cell: ({ row }) => {
            return (
                <div className="flex flex-col gap-2">
                    <span className="font-medium">{formatCurrency(row.original.total_amount)}</span>
                    {row.original.delay_charges > 0 && (
                        <span className="text-sm text-red-500">+{formatCurrency(row.original.delay_charges)} delay</span>
                    )}
                    {row.original.damage_charges > 0 && (
                        <div className="text-sm text-red-500">+{formatCurrency(row.original.damage_charges)} damage</div>
                    )}
                </div>
            );
        },
    },
    {
        accessorKey: 'paymentStatus',
        header: 'Payment Status',
        cell: ({ row }) => {
            return getPaymentBadge(row.original.payment_status);
        },
    },
    {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => {
            return getStatusBadge(row.original.status);
        },
    },
    {
        accessorKey: 'action',
        header: 'Action',
        cell: ({ row }) => {
            return (
                <Button variant="outline" size="sm" asChild>
                    <Link href={route('admin.rentals.show', row.original.id)}>
                        <Eye className="h-4 w-4" />
                    </Link>
                </Button>
            );
        },
    },
];
