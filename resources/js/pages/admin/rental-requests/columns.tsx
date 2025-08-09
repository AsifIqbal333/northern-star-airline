'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { RentalRequest } from '@/types/database';
import { Link, router } from '@inertiajs/react';
import { ColumnDef } from '@tanstack/react-table';
import { CircleX, Eye, MoreHorizontal } from 'lucide-react';

function handleDelete(id: number) {
    if (confirm('Are you sure to delete?')) {
        router.delete(route('admin.rental-requests.destroy', id));
    }
}

// function handleChangeStatus(id: number, status: string) {
//     router.put(
//         route('admin.rental-requests.update', id),
//         { status },
//         {
//             preserveScroll: true,
//             onSuccess: () => {
//                 toast.success('Status updated successfully');
//             },
//         },
//     );
// }

const getStatusBadge = (status: string) => {
    const colors = {
        pending: 'bg-blue-500',
        accepted: 'bg-green-500',
        completed: 'bg-green-500',
        rejected: 'bg-red-500',
        cancelled: 'bg-red-500',
    };

    return (
        // @ts-expect-error error-handled
        <Badge className={colors[status] || 'bg-gray-500'}>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>
    );
};

// const statusOptions = [
//     { label: 'Pending', value: 'pending' },
//     { label: 'Accepted', value: 'accepted' },
//     { label: 'Rejected', value: 'rejected' },
//     { label: 'Completed', value: 'completed' },
//     { label: 'Cancelled', value: 'cancelled' },
// ];

export const columns: ColumnDef<RentalRequest>[] = [
    {
        accessorKey: 'thumbnail',
        header: 'Thumbnail',
        cell: ({ row }) => {
            return (
                <Avatar>
                    <AvatarImage src={row.original.car.thumbnail!} alt={row.original.car.name} />
                    <AvatarFallback>IM</AvatarFallback>
                </Avatar>
            );
        },
    },
    {
        accessorKey: 'car',
        header: 'Car',
        cell: ({ row }) => {
            return <span>{row.original.car.name}</span>;
        },
    },
    {
        accessorKey: 'customer',
        header: 'Customer',
        cell: ({ row }) => {
            return (
                <div className="flex flex-col gap-2">
                    <span className="font-medium">{row.original.full_name}</span>
                    <span>{row.original.email}</span>
                    <span>{row.original.phone}</span>
                </div>
            );
        },
    },
    {
        accessorKey: 'pickUp',
        header: 'PickUp',
        cell: ({ row }) => {
            return (
                <div className="flex flex-col gap-2">
                    <span className="font-medium">{row.original.pick_up}</span>
                    <span>{row.original.pick_up_time}</span>
                </div>
            );
        },
    },
    {
        accessorKey: 'dropOff',
        header: 'DropOff',
        cell: ({ row }) => {
            return (
                <div className="flex flex-col gap-2">
                    <span className="font-medium">{row.original.drop_off}</span>
                    <span>{row.original.drop_off_time}</span>
                </div>
            );
        },
    },
    {
        accessorKey: 'createdAt',
        header: 'Requested At',
        cell: ({ row }) => {
            return <span>{row.original.created_at}</span>;
        },
    },
    {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => {
            return getStatusBadge(row.original.status);
        },
    },
    // {
    //     accessorKey: 'status',
    //     header: 'Status',
    //     cell: ({ row }) => {
    //         return (
    //             <Select defaultValue={row.original.status} onValueChange={(value) => handleChangeStatus(row.original.id, value)}>
    //                 <SelectTrigger className="">
    //                     <SelectValue placeholder="Update Status" />
    //                 </SelectTrigger>
    //                 <SelectContent>
    //                     <SelectGroup>
    //                         <SelectLabel>Status</SelectLabel>
    //                         {statusOptions.map((item) => (
    //                             <SelectItem value={item.value}>{item.label}</SelectItem>
    //                         ))}
    //                     </SelectGroup>
    //                 </SelectContent>
    //             </Select>
    //         );
    //     },
    // },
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
                                href={route('admin.rental-requests.show', row.original.id)}
                                className="flex w-full cursor-pointer items-center gap-2 text-blue-500 focus:bg-transparent focus:text-blue-500"
                            >
                                <Eye size={16} className="text-blue-500" />
                                <span>Show</span>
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
