import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { formatCurrency } from '@/lib/utils';
import { BreadcrumbItem } from '@/types';
import { Rental } from '@/types/database';
import { Head, useForm } from '@inertiajs/react';
import { Car, Clock, DollarSign, MapPin, User } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Rentals Management',
        href: route('admin.rentals.index'),
    },
    {
        title: 'Rental Details',
        href: route('admin.rentals.index'),
    },
];

const RentalShow = ({ rental }: { rental: Rental }) => {
    const [showReturnDialog, setShowReturnDialog] = useState(false);

    const { data, setData, post, processing, errors } = useForm({
        actual_return_date: '',
        damage_charges: 0,
        delay_charges: 0,
        damage_notes: '',
        damage_images: [] as File[],
    });

    const handleReturnSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('admin.rentals.return', rental.id), {
            onSuccess: () => {
                setShowReturnDialog(false);
            },
        });
    };

    const getStatusBadge = (status: string) => {
        const colors = {
            active: 'bg-blue-500',
            completed: 'bg-green-500',
            cancelled: 'bg-red-500',
        };

        return (
            // @ts-expect-error handled
            <Badge className={colors[status] || 'bg-gray-500'}>{status.charAt(0).toUpperCase() + status.slice(1)}</Badge>
        );
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Rental Details" />
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">{getStatusBadge(rental.status)}</div>

                    {rental.status === 'active' && (
                        <Dialog open={showReturnDialog} onOpenChange={setShowReturnDialog}>
                            <DialogTrigger asChild>
                                <Button>Process Return</Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-md">
                                <DialogHeader>
                                    <DialogTitle>Process Car Return</DialogTitle>
                                </DialogHeader>
                                <form onSubmit={handleReturnSubmit} className="space-y-4">
                                    <div>
                                        <Label htmlFor="actual_return_date">Actual Return Date & Time</Label>
                                        <Input
                                            id="actual_return_date"
                                            type="datetime-local"
                                            value={data.actual_return_date}
                                            onChange={(e) => setData('actual_return_date', e.target.value)}
                                            required
                                        />
                                        <InputError className="mt-2" message={errors.actual_return_date} />
                                    </div>

                                    <div>
                                        <Label htmlFor="delay_charges">Delay Charges ($)</Label>
                                        <Input
                                            id="delay_charges"
                                            type="number"
                                            step="0.01"
                                            min="0"
                                            value={data.delay_charges}
                                            onChange={(e) => setData('delay_charges', Number(e.target.value))}
                                        />
                                        <InputError className="mt-2" message={errors.delay_charges} />
                                    </div>

                                    <div>
                                        <Label htmlFor="damage_charges">Damage Charges ($)</Label>
                                        <Input
                                            id="damage_charges"
                                            type="number"
                                            step="0.01"
                                            min="0"
                                            value={data.damage_charges}
                                            onChange={(e) => setData('damage_charges', Number(e.target.value))}
                                        />
                                        <InputError className="mt-2" message={errors.damage_charges} />
                                    </div>

                                    <div>
                                        <Label htmlFor="damage_notes">Damage Notes</Label>
                                        <Textarea
                                            id="damage_notes"
                                            value={data.damage_notes}
                                            onChange={(e) => setData('damage_notes', e.target.value)}
                                            placeholder="Describe any damages..."
                                        />
                                        <InputError className="mt-2" message={errors.damage_notes} />
                                    </div>

                                    <div>
                                        <Label htmlFor="damage_images">Damage Images</Label>
                                        <Input
                                            id="damage_images"
                                            type="file"
                                            multiple
                                            accept="image/*"
                                            onChange={(e) => {
                                                if (e.target.files && e.target.files.length > 0) {
                                                    // @ts-expect-error handled
                                                    setData('damage_images', e.target.files);
                                                }
                                            }}
                                        />
                                        <InputError className="mt-2" message={errors.damage_images} />
                                    </div>

                                    <div className="flex justify-end space-x-2">
                                        <Button type="button" variant="outline" onClick={() => setShowReturnDialog(false)}>
                                            Cancel
                                        </Button>
                                        <Button type="submit" disabled={processing}>
                                            {processing ? 'Processing...' : 'Process Return'}
                                        </Button>
                                    </div>
                                </form>
                            </DialogContent>
                        </Dialog>
                    )}
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                    {/* Customer Information */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <User className="mr-2 h-5 w-5" />
                                Customer Information
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div>
                                <p className="font-medium">{rental.user.name}</p>
                                <p className="text-sm text-gray-500">{rental.user.email}</p>
                            </div>
                            <div>
                                <p className="text-sm font-medium">Phone:</p>
                                <p className="text-sm">{rental.rentalRequest.phone}</p>
                            </div>
                            <div>
                                <p className="text-sm font-medium">Identity Number:</p>
                                <p className="text-sm">{rental.rentalRequest.identity_number}</p>
                            </div>
                            <div>
                                <p className="text-sm font-medium">Driving License:</p>
                                <p className="text-sm">{rental.rentalRequest.driving_license}</p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Car Information */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <Car className="mr-2 h-5 w-5" />
                                Car Information
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div>
                                <p className="font-medium">{rental.car.name}</p>
                                <p className="text-sm text-gray-500">{rental.car.class_type}</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <p className="font-medium">Seats:</p>
                                    <p>{rental.car.number_of_seats}</p>
                                </div>
                                <div>
                                    <p className="font-medium">Bags:</p>
                                    <p>{rental.car.number_of_bags}</p>
                                </div>
                            </div>
                            <div>
                                <p className="text-sm font-medium">Hourly Rate:</p>
                                <p className="text-sm">{formatCurrency(rental.hourly_rate)}</p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Location & Time */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <MapPin className="mr-2 h-5 w-5" />
                                Rental Details
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div>
                                <p className="text-sm font-medium">Pick-up Location:</p>
                                <p className="text-sm">{rental.pick_up}</p>
                            </div>
                            <div>
                                <p className="text-sm font-medium">Drop-off Location:</p>
                                <p className="text-sm">{rental.drop_off}</p>
                            </div>
                            <div>
                                <p className="text-sm font-medium">Start Date:</p>
                                <p className="text-sm">{rental.start_date}</p>
                            </div>
                            <div>
                                <p className="text-sm font-medium">End Date:</p>
                                <p className="text-sm">{rental.end_date}</p>
                            </div>
                            {rental.actual_return_date && (
                                <div>
                                    <p className="text-sm font-medium">Actual Return:</p>
                                    <p className="text-sm">{rental.actual_return_date}</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Payment & Charges */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <DollarSign className="mr-2 h-5 w-5" />
                                Payment Information
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex justify-between">
                                <span>Base Amount ({rental.total_hours} hours):</span>
                                <span>{formatCurrency(rental.base_amount)}</span>
                            </div>

                            {rental.delay_charges > 0 && (
                                <div className="flex justify-between text-red-600">
                                    <span>Delay Charges:</span>
                                    <span>+{formatCurrency(rental.delay_charges)}</span>
                                </div>
                            )}

                            {rental.damage_charges > 0 && (
                                <div className="flex justify-between text-red-600">
                                    <span>Damage Charges:</span>
                                    <span>+{formatCurrency(rental.damage_charges)}</span>
                                </div>
                            )}

                            <hr />
                            <div className="flex justify-between text-lg font-bold">
                                <span>Total Amount:</span>
                                <span>{formatCurrency(rental.total_amount)}</span>
                            </div>

                            <div className="flex justify-between">
                                <span>Payment Status:</span>
                                <Badge
                                    className={
                                        rental.payment_status === 'paid'
                                            ? 'bg-green-500'
                                            : rental.payment_status === 'pending'
                                              ? 'bg-yellow-500'
                                              : 'bg-red-500'
                                    }
                                >
                                    {rental.payment_status.charAt(0).toUpperCase() + rental.payment_status.slice(1)}
                                </Badge>
                            </div>

                            {rental.stripe_payment_link && rental.payment_status === 'pending' && (
                                <div>
                                    <p className="mb-2 text-sm font-medium">Payment Link:</p>
                                    <Button variant="outline" size="sm" onClick={() => window.open(rental.stripe_payment_link, '_blank')}>
                                        Open Payment Link
                                    </Button>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Additional Information */}
                    <Card>
                        <CardHeader>
                            <CardTitle className="flex items-center">
                                <Clock className="mr-2 h-5 w-5" />
                                Additional Information
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            <div>
                                <p className="text-sm font-medium">Rental Purpose:</p>
                                <p className="text-sm">{rental.rentalRequest.rental_purpose}</p>
                            </div>
                            <div>
                                <p className="text-sm font-medium">Need Driver:</p>
                                <p className="text-sm">{rental.rentalRequest.need_driver ? 'Yes' : 'No'}</p>
                            </div>
                            {rental.rentalRequest.need_driver && (
                                <div>
                                    <p className="text-sm font-medium">Driver Language:</p>
                                    <p className="text-sm">{rental.rentalRequest.driver_language}</p>
                                </div>
                            )}
                            <div>
                                <p className="text-sm font-medium">Fuel Return Policy:</p>
                                <p className="text-sm">{rental.rentalRequest.feul_return_policy}</p>
                            </div>
                            {rental.damage_notes && (
                                <div>
                                    <p className="text-sm font-medium">Damage Notes:</p>
                                    <p className="text-sm">{rental.damage_notes}</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Damage Images */}
                {rental.damage_images && rental.damage_images.length > 0 && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Damage Images</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                                {rental.damage_images.map((image, index) => (
                                    <img key={index} src={image} alt={`Damage ${index + 1}`} className="h-32 w-full rounded-lg border object-cover" />
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>
        </AppLayout>
    );
};

export default RentalShow;
