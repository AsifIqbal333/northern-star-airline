'use client';

import { cn } from '@/lib/utils';
import { Transaction } from '@/types/database';
import { TransactionStatus } from '@/types/global';
import { ColumnDef } from '@tanstack/react-table';

const statusColor = (status: TransactionStatus) => {
    let color = '';
    switch (status) {
        case 'pending':
            color = 'text-gray-500';
            break;

        case 'paid':
            color = 'text-green-500';
            break;

        case 'failed':
            color = 'text-red-500';
            break;

        case 'refunded':
            color = 'text-yellow-500';
            break;

        default:
            color = 'text-green-500';
            break;
    }

    return color;
};
export const columns: ColumnDef<Transaction>[] = [
    {
        accessorKey: 'id',
        header: 'Booking ID',
    },
    {
        accessorKey: 'type',
        header: 'Product/Service',
    },
    {
        accessorKey: 'created_at',
        header: 'Date',
    },
    {
        accessorKey: 'amount',
        header: 'Amount',
        cell: ({ row }) => {
            const formatted = new Intl.NumberFormat('en-US', {
                style: 'currency',
                currency: 'USD',
            }).format(row.original.amount);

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
    // {
    //     id: 'actions',
    //     cell: () => {
    //         return (
    //             <DropdownMenu>
    //                 <DropdownMenuTrigger asChild>
    //                     <Button variant="ghost" className="h-8 w-8 p-0">
    //                         <span className="sr-only">Open menu</span>
    //                         <MoreHorizontal className="h-4 w-4" />
    //                     </Button>
    //                 </DropdownMenuTrigger>
    //                 <DropdownMenuContent align="end">
    //                     <DropdownMenuItem className="cursor-pointer focus:bg-transparent focus:text-blue-500">
    //                         <Link
    //                             href={'#'}
    //                             className="flex cursor-pointer items-center gap-2 text-blue-500 focus:bg-transparent focus:text-blue-500"
    //                         >
    //                             <Pencil size={16} className="text-blue-500" />
    //                             <span>Edit</span>
    //                         </Link>
    //                     </DropdownMenuItem>

    //                     <DropdownMenuItem className="cursor-pointer focus:bg-transparent focus:text-yellow-500">
    //                         <Link
    //                             href={'#'}
    //                             className="flex cursor-pointer items-center gap-2 text-yellow-500 focus:bg-transparent focus:text-yellow-500"
    //                         >
    //                             <CloudDownload size={16} className="text-yellow-500" />
    //                             <span>Download</span>
    //                         </Link>
    //                     </DropdownMenuItem>

    //                     <DropdownMenuItem className="cursor-pointer focus:bg-transparent focus:text-red-500">
    //                         <Link href={'#'} className="flex cursor-pointer items-center gap-2 text-red-500 focus:bg-transparent focus:text-red-500">
    //                             <Trash2 size={16} className="text-red-500" />
    //                             <span>Delete</span>
    //                         </Link>
    //                     </DropdownMenuItem>
    //                 </DropdownMenuContent>
    //             </DropdownMenu>
    //         );
    //     },
    // },
];
