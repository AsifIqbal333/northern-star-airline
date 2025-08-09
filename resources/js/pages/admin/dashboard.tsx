import NotificationsPanel from '@/components/dashboard/notifications-panel';
import StatCard from '@/components/dashboard/stat-card';
import UserProgressCard from '@/components/dashboard/user-progresed-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { notifications } from '@/lib/data';
import { formatCurrency, formatToShortNumber } from '@/lib/utils';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, usePage } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Admin Dashboard',
        href: route('admin.dashboard'),
    },
];

interface PageProps extends SharedData {
    fligtBookings: number;
    hotelBookings: number;
    carBookings: number;
    corporats: number;
    vendors: number;
    customers: number;
    dailyIncome: number;
    weeklyIncome: number;
    monthlyIncome: number;
}
export default function Dashboard() {
    const props = usePage<PageProps>().props;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <div className="grid-col-1 grid gap-6 lg:grid-cols-2">
                    <div className="flex flex-col gap-4">
                        <UserProgressCard user={props.auth.user} btnText="Add A New Product" btnLink={route('admin.products.create')} />
                        <Card className="mx-auto w-full rounded-lg bg-white shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-theme-gray text-lg font-semibold capitalize md:text-xl">total bookings</CardTitle>
                            </CardHeader>
                            <CardContent className="">
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <StatCard value={props.fligtBookings} description="flights" className="bg-theme-purple px-5" />
                                    <StatCard value={props.hotelBookings} description="hotels" className="bg-theme-orange px-5" />
                                    <StatCard value={props.carBookings} description="car rental" className="bg-theme-green px-5" />
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                    <NotificationsPanel notifications={notifications} viewAllLink="#" />
                </div>

                <div className="grid-col-1 grid gap-6 lg:grid-cols-2">
                    <div className="flex flex-col gap-4">
                        <Card className="mx-auto w-full rounded-lg bg-white shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-theme-gray text-lg font-semibold capitalize md:text-xl">active users</CardTitle>
                            </CardHeader>
                            <CardContent className="">
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <StatCard value={props.corporats} description="corporate" className="bg-theme-purple px-5" />
                                    <StatCard value={props.vendors} description="vendors" className="bg-theme-orange px-5" />
                                    <StatCard value={props.customers} description="customers" className="bg-theme-green px-5" />
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="mx-auto w-full rounded-lg bg-white shadow-sm">
                            <CardHeader>
                                <CardTitle className="text-theme-gray text-lg font-semibold capitalize md:text-xl">revenue statistics</CardTitle>
                            </CardHeader>
                            <CardContent className="">
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <StatCard
                                        value={formatToShortNumber(formatCurrency(props.dailyIncome))}
                                        description="daily"
                                        className="bg-theme-purple px-5"
                                    />
                                    <StatCard
                                        value={formatToShortNumber(formatCurrency(props.weeklyIncome))}
                                        description="weekly"
                                        className="bg-theme-orange px-5"
                                    />
                                    <StatCard
                                        value={formatToShortNumber(formatCurrency(props.monthlyIncome))}
                                        description="monthly"
                                        className="bg-theme-green px-5"
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    <div className="flex flex-col justify-between gap-4">
                        <Card className="bg-theme-purple">
                            <CardContent>
                                <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
                                    <h5 className="text-sm font-medium capitalize">start selling something new</h5>
                                    <Button className="bg-theme-blue hover:bg-theme-blue text-white capitalize">add a new request</Button>
                                </div>
                            </CardContent>
                        </Card>
                        <Card className="bg-theme-green">
                            <CardContent>
                                <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
                                    <h5 className="text-sm font-medium capitalize">track all your reservations here</h5>
                                    <Button className="bg-[#01ADB8] text-white capitalize hover:bg-[#01ADB8]">view booking status</Button>
                                </div>
                            </CardContent>
                        </Card>
                        <Card className="bg-theme-orange">
                            <CardContent>
                                <div className="flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
                                    <h5 className="text-sm font-medium capitalize">request earnings to your account</h5>
                                    <Button className="bg-[#FF7F50] px-6 text-white capitalize hover:bg-[#FF7F50]">request payment</Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}
