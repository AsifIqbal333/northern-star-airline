import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { formatCurrency } from '@/lib/utils';
import { BreadcrumbItem } from '@/types';
import { RentalRequest } from '@/types/database';
import { Head, router } from '@inertiajs/react';
import { Download } from 'lucide-react';
import { toast } from 'sonner';

const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
        case 'pending':
            return 'bg-yellow-100 text-yellow-800 border-yellow-200';
        case 'approved':
            return 'bg-green-100 text-green-800 border-green-200';
        case 'rejected':
            return 'bg-red-100 text-red-800 border-red-200';
        case 'completed':
            return 'bg-blue-100 text-blue-800 border-blue-200';
        default:
            return 'bg-gray-100 text-gray-800 border-gray-200';
    }
};

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Rental Requests',
        href: route('admin.rental-requests.index'),
    },
    {
        title: 'Request Details',
        href: route('admin.rental-requests.index'),
    },
];

export default function Show({ request }: { request: RentalRequest }) {
    function handleChangeStatus(status: string) {
        router.put(
            route('admin.rental-requests.update', request.id),
            { status },
            {
                preserveScroll: true,
                onSuccess: () => {
                    toast.success('Status updated successfully');
                },
            },
        );
    }

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Rental Requests" />
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <Card className="w-full">
                    <CardHeader>
                        <CardTitle className="capitalize">Request Details</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 gap-8 p-6 md:grid-cols-2">
                            {/* Customer Information */}
                            <div>
                                <h3 className="mb-4 text-lg font-semibold text-gray-900">Customer Information</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center space-x-3">
                                        <img src={request.avatar} alt={request.full_name} className="h-16 w-16 rounded-full object-cover" />
                                        <div>
                                            <p className="font-medium text-gray-900">{request.full_name}</p>
                                            <p className="text-sm text-gray-500">#{request.uuid}</p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 gap-3">
                                        <div>
                                            <label className="text-xs font-medium tracking-wide text-gray-500 uppercase">Email</label>
                                            <p className="text-sm text-gray-900">{request.email}</p>
                                        </div>
                                        <div>
                                            <label className="text-xs font-medium tracking-wide text-gray-500 uppercase">Phone</label>
                                            <p className="text-sm text-gray-900">{request.phone}</p>
                                        </div>
                                        <div>
                                            <label className="text-xs font-medium tracking-wide text-gray-500 uppercase">Identity Number</label>
                                            <p className="text-sm text-gray-900">{request.identity_number}</p>
                                        </div>
                                        <div>
                                            <label className="text-xs font-medium tracking-wide text-gray-500 uppercase">Driving License</label>
                                            <p className="text-sm text-gray-900">{request.driving_license}</p>
                                            <p className="text-xs text-gray-500">Expires: {request.driving_license_expiry}</p>
                                        </div>
                                        {request.address && (
                                            <div>
                                                <label className="text-xs font-medium tracking-wide text-gray-500 uppercase">Address</label>
                                                <p className="text-sm text-gray-900">{request.address}</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>

                            {/* Rental Details */}
                            <div>
                                <h3 className="mb-4 text-lg font-semibold text-gray-900">Rental Details</h3>
                                <div className="space-y-4">
                                    <div className="rounded-lg bg-gray-50 p-4">
                                        <div className="mb-3 flex items-center space-x-3">
                                            <img src={request.car.thumbnail!} alt={request.car.name} className="h-15 w-20 rounded object-cover" />
                                            <div>
                                                <p className="font-medium text-gray-900">{request.car.name}</p>
                                                <p className="text-sm text-gray-500">{request.car.class_type}</p>
                                                <p className="text-sm font-medium text-green-600">{formatCurrency(request.car.hourly_rate)}/hour</p>
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-600">{request.car.description}</p>
                                    </div>

                                    <div className="grid grid-cols-1 gap-3">
                                        <div>
                                            <label className="text-xs font-medium tracking-wide text-gray-500 uppercase">Purpose</label>
                                            <p className="text-sm text-gray-900">{request.rental_purpose}</p>
                                        </div>
                                        <div>
                                            <label className="text-xs font-medium tracking-wide text-gray-500 uppercase">Pickup Location</label>
                                            <p className="text-sm text-gray-900">{request.pick_up}</p>
                                            {/* <p className="text-xs text-gray-500">{formatDateTime(request.pick_up_time)}</p> */}
                                            <p className="text-xs text-gray-500">{request.pick_up_time}</p>
                                        </div>
                                        <div>
                                            <label className="text-xs font-medium tracking-wide text-gray-500 uppercase">Drop-off Location</label>
                                            <p className="text-sm text-gray-900">{request.drop_off}</p>
                                            <p className="text-xs text-gray-500">{request.drop_off_time}</p>
                                        </div>
                                        <div>
                                            <label className="text-xs font-medium tracking-wide text-gray-500 uppercase">Driver Required</label>
                                            <p className="text-sm text-gray-900">{request.need_driver ? 'Yes' : 'No'}</p>
                                            {request.need_driver && request.driver_language && (
                                                <p className="text-xs text-gray-500">Language: {request.driver_language}</p>
                                            )}
                                        </div>
                                        <div>
                                            <label className="text-xs font-medium tracking-wide text-gray-500 uppercase">Fuel Policy</label>
                                            <p className="text-sm text-gray-900">{request.feul_return_policy}</p>
                                            <p className="text-xs text-gray-500">Cost responsibility: {request.feul_cost_responsible}</p>
                                        </div>
                                        <div>
                                            <label className="text-xs font-medium tracking-wide text-gray-500 uppercase">Status</label>
                                            <span
                                                className={`inline-block rounded-full border px-3 py-1 text-xs font-medium ${getStatusColor(request.status)}`}
                                            >
                                                {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Additional Options */}
                                    <div className="flex flex-wrap gap-2">
                                        {request.extra_charges && (
                                            <span className="inline-flex items-center rounded-full bg-orange-100 px-2 py-1 text-xs font-medium text-orange-800">
                                                Extra Charges Applicable
                                            </span>
                                        )}
                                        {request.info_correct && (
                                            <span className="inline-flex items-center rounded-full bg-green-100 px-2 py-1 text-xs font-medium text-green-800">
                                                Information Verified
                                            </span>
                                        )}
                                        {request.car.recommended && (
                                            <span className="inline-flex items-center rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-800">
                                                Recommended Car
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Documents Section */}
                        <div className="px-6 pb-6">
                            <h3 className="mb-4 text-lg font-semibold text-gray-900">Documents</h3>
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div className="rounded-lg border p-4">
                                    <h4 className="mb-2 font-medium text-gray-900">Identity Document</h4>
                                    <img src={request.identity_image} alt="Identity Document" className="h-32 w-full rounded border object-cover" />
                                    <button className="mt-2 inline-flex items-center rounded-md border border-gray-300 bg-white px-3 py-1 text-xs font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none">
                                        <Download className="mr-1 h-3 w-3" />
                                        Download
                                    </button>
                                </div>
                                <div className="rounded-lg border p-4">
                                    <h4 className="mb-2 font-medium text-gray-900">Driving License</h4>
                                    <img
                                        src={request.driving_license_image}
                                        alt="Driving License"
                                        className="h-32 w-full rounded border object-cover"
                                    />
                                    <button className="mt-2 inline-flex items-center rounded-md border border-gray-300 bg-white px-3 py-1 text-xs font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:outline-none">
                                        <Download className="mr-1 h-3 w-3" />
                                        Download
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Car Images Section */}
                        <div className="px-6 pb-6">
                            <h3 className="mb-4 text-lg font-semibold text-gray-900">Car Images</h3>
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                {request.car.images.map((image, index) => (
                                    <div key={index} className="overflow-hidden rounded-lg border">
                                        <img src={image} alt={`${request.car.name} ${index + 1}`} className="h-32 w-full object-cover" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col gap-3 border-t bg-gray-50 px-6 py-4 sm:flex-row sm:justify-end">
                            {request.status === 'pending' && (
                                <>
                                    <Button variant={'theme'} onClick={() => handleChangeStatus('accepted')}>
                                        {' '}
                                        Approve Request
                                    </Button>
                                    <Button variant={'destructive'} onClick={() => handleChangeStatus('rejected')}>
                                        {' '}
                                        Reject Request
                                    </Button>
                                </>
                            )}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}
