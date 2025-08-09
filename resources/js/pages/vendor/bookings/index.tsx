import Bookings from '@/components/dashboard/bookings';
import AppLayout from '@/layouts/app-layout';
import { bookings } from '@/lib/data';
import { type BreadcrumbItem } from '@/types';
import { Head } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Bookings',
        href: route('vendor.bookings.index'),
    },
];

export default function BookingPage() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Bookings" />

            {/* flex h-full flex-1 flex-col gap-6  */}
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <Bookings bookings={bookings} />
            </div>
        </AppLayout>
    );
}
