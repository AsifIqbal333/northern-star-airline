import Users from '@/components/dashboard/users';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { User } from '@/types/database';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'User Management',
        href: route('admin.users.index'),
    },
];

interface PageProps {
    users: User[];
}
export default function UsersPage({ users }: PageProps) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="User Management" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <Users data={users} type="user" />

                {/* <Card className="mx-auto w-full rounded-lg bg-white shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-theme-gray text-lg font-semibold capitalize md:text-xl">key metrics this month</CardTitle>
                    </CardHeader>
                    <CardContent className="">
                        <div className="flex flex-wrap items-center gap-8">
                            <StatCard value="1,273" description="total active users" className="bg-theme-purple px-5" />
                            <StatCard value="250" description="bookings made" className="bg-theme-orange px-5" />
                            <StatCard value="73%" description="engagement rate" className="bg-theme-green px-5" />
                        </div>
                    </CardContent>
                </Card> */}
            </div>
        </AppLayout>
    );
}
