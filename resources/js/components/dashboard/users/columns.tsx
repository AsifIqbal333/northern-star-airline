'use client';

import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { USER } from '@/constants/role';
import { User } from '@/types/database';
import { Link } from '@inertiajs/react';
import { ColumnDef } from '@tanstack/react-table';
import { CircleX, Eye, MoreHorizontal, UserPen } from 'lucide-react';

export const columns: ColumnDef<User>[] = [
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
        accessorKey: 'role',
        header: 'Role',
        cell: ({ row }) => {
            return <span>{row.original.role.name}</span>;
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
                        {row.original.role_id == USER && (
                            <DropdownMenuItem className="cursor-pointer focus:bg-transparent focus:text-blue-500">
                                <Link
                                    href={route('admin.customers.show', row.original.id)}
                                    className="flex cursor-pointer items-center gap-2 text-indigo-500 focus:bg-transparent focus:text-indigo-500"
                                >
                                    <Eye size={16} className="text-indigo-500" />
                                    <span>View</span>
                                </Link>
                            </DropdownMenuItem>
                        )}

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
