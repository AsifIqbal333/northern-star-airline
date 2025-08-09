import StatCard from '@/components/dashboard/stat-card';
import Users from '@/components/dashboard/users';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { VENDOR } from '@/constants/role';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { User } from '@/types/database';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Vendor Management',
        href: route('admin.vendors.index'),
    },
];

export default function BookingPage() {
    const users: User[] = [];
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Vendor Management" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <Users data={users.filter((item) => item.role_id == VENDOR)} type="vendor" />

                <Card className="mx-auto w-full rounded-lg bg-white shadow-sm">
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
                </Card>
            </div>
        </AppLayout>
    );
}
