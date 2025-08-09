import ActiveBookings from '@/components/dashboard/active-bookings';
import GaugeChart from '@/components/dashboard/gauge-chart';
import NotificationsPanel from '@/components/dashboard/notifications-panel';
import PerformanceBarChart from '@/components/dashboard/performance-bar-chart';
import UserProgressCard from '@/components/dashboard/user-progresed-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { notifications } from '@/lib/data';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { Head, usePage } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Vendor Dashboard',
        href: route('vendor.dashboard'),
    },
];

export default function Dashboard() {
    const { auth } = usePage<SharedData>().props;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            {/* flex h-full flex-1 flex-col gap-6  */}
            {/* mx-2 space-y-6 */}
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                {/* grid-col-1 grid gap-6 lg:grid-cols-2 */}
                {/* flex flex-col gap-6 md:flex-row */}
                <div className="grid-col-1 grid gap-6 lg:grid-cols-2">
                    <div className="flex flex-col gap-4">
                        <UserProgressCard user={auth.user} btnText="Add A New Product" btnLink="#" />
                        <GaugeChart />
                    </div>
                    <NotificationsPanel notifications={notifications} viewAllLink="#" />
                </div>
                <div className="grid-col-1 grid gap-6 lg:grid-cols-2">
                    <ActiveBookings />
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

                <Card className="w-full">
                    <CardHeader>
                        <CardTitle className="text-lg font-medium">Top Performing Products/Services</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="h-96">
                            <PerformanceBarChart />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
