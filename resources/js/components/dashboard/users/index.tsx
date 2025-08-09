import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { DataTable } from '@/components/ui/data-table';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useFilteredSearch } from '@/hooks/use-filtered-filter';
import { userRoles } from '@/lib/utils';
import { User } from '@/types/database';
import { Link } from '@inertiajs/react';
import { useState } from 'react';
import { columns } from './columns';

type UserType = 'user' | 'vendor' | 'corporate';
interface PageProps {
    data: User[];
    type: UserType;
}

export default function Users({ data, type }: PageProps) {
    const [search, setSearch] = useState('');
    const [userType, setUserType] = useState('');

    // const tableColumns = (page: UserType) => {
    //     switch (page) {
    //         case 'user':
    //             return columns;
    //         case 'vendor':
    //             return vendorColumns;

    //         default:
    //             return columns;
    //     }
    // };

    // Filter data based on the search query
    const filteredData = useFilteredSearch(data, search, userType !== 'all' ? userType : '');

    return (
        <Card>
            <CardHeader className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-theme-gray mb-0.5 text-lg font-medium capitalize">users</h3>
                    {type === 'user' && (
                        <Link href={route('admin.users.create')}>
                            <Button variant={'theme'} className="capitalize">
                                add new user
                            </Button>
                        </Link>
                    )}
                </div>
                <div className="flex items-center justify-between gap-2">
                    <Input type="search" placeholder="Search..." className="w-full" value={search} onChange={(e) => setSearch(e.target.value)} />
                    <Select value={userType} onValueChange={setUserType}>
                        <SelectTrigger className="max-w-64">
                            <SelectValue placeholder="Filter by role" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectGroup>
                                <SelectLabel>Roles</SelectLabel>
                                <SelectItem value="all">ALL</SelectItem>
                                {userRoles()
                                    .filter((role) => role.value !== 'admin')
                                    .map((role) => (
                                        <SelectItem key={role.value} value={role.value}>
                                            {role.label}
                                        </SelectItem>
                                    ))}
                            </SelectGroup>
                        </SelectContent>
                    </Select>
                    {/* <Button variant="outline" className="text-gray-500">
                        <SlidersHorizontal strokeWidth={1.5} size={16} />
                        <span className="text-sm font-normal">Filter</span>
                    </Button> */}
                </div>
            </CardHeader>
            <CardContent>
                <DataTable columns={columns} data={filteredData} className="rounded-none border-0" tableHeadClassName="bg-muted/50" />
            </CardContent>
        </Card>
    );
}
