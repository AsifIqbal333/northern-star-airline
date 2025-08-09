import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Footer from '@/components/website/footer';
import Navbar from '@/components/website/navbar';
import { formatCurrency } from '@/lib/utils';
import { Rental } from '@/types/database';
import { Head } from '@inertiajs/react';
import { trans } from 'laravel-translator';
import { Calendar, Car, CheckCircle, DollarSign, MapPin } from 'lucide-react';

export default function PaymentSuccess({ rental }: { rental: Rental }) {
    return (
        <>
            <Head title={trans('website.paymentSuccess')} />
            <header>
                <Navbar className="bg-theme-blue relative" />
            </header>
            <main className="mx-auto mt-10 mb-10 max-w-2xl space-y-6">
                <div className="text-center">
                    <CheckCircle className="mx-auto mb-4 h-16 w-16 text-green-500" />
                    <h1 className="text-3xl font-bold text-green-600">{trans('website.paymentSuccess')}!</h1>
                    <p className="mt-2 text-gray-600">{trans('website.rentalPaymentSuccess')}</p>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center">
                            <Car className="mr-2 h-5 w-5" />
                            {trans('website.rentalConfirmation')}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <div>
                                <p className="text-sm font-medium text-gray-500">{trans('website.car')}</p>
                                <p className="font-semibold">{rental.car.name}</p>
                                <p className="text-sm text-gray-600 capitalize">{rental.car.class_type}</p>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-gray-500">{trans('website.rentalId')}</p>
                                <p className="font-mono text-sm">{rental.uuid}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                            <div>
                                <p className="flex items-center text-sm font-medium text-gray-500">
                                    <Calendar className="mr-1 h-4 w-4" />
                                    {trans('website.pick-up')}
                                </p>
                                <p className="font-semibold">{rental.start_date}</p>
                                <p className="flex items-center text-sm text-gray-600">
                                    <MapPin className="mr-1 h-4 w-4" />
                                    {rental.pick_up}
                                </p>
                            </div>
                            <div>
                                <p className="flex items-center text-sm font-medium text-gray-500">
                                    <Calendar className="mr-1 h-4 w-4" />
                                    {trans('website.drop-off')}
                                </p>
                                <p className="font-semibold">{rental.end_date}</p>
                                <p className="flex items-center text-sm text-gray-600">
                                    <MapPin className="mr-1 h-4 w-4" />
                                    {rental.drop_off}
                                </p>
                            </div>
                        </div>

                        <div className="border-t pt-4">
                            <div className="flex items-center justify-between">
                                <span className="flex items-center text-sm font-medium text-gray-500">
                                    <DollarSign className="mr-1 h-4 w-4" />
                                    {trans('website.totalAmountPaid')}
                                </span>
                                <span className="text-xl font-bold text-green-600">{formatCurrency(rental.total_amount)}</span>
                            </div>
                            <p className="mt-1 text-sm text-gray-600">
                                ({rental.total_hours} {trans('website.hoursAt')} {formatCurrency(rental.hourly_rate)}/{trans('website.hour')})
                            </p>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader>
                        <CardTitle>{trans('website.whatsNext')}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                        <div className="flex items-start space-x-3">
                            <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-sm font-bold text-white">
                                1
                            </div>
                            <div>
                                <p className="font-medium">{trans('website.confirmationEmail')}</p>
                                <p className="text-sm text-gray-600">{trans('website.youWillrecieveConfirmation')}</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-3">
                            <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-sm font-bold text-white">
                                2
                            </div>
                            <div>
                                <p className="font-medium">{trans('website.pickUpInstruction')}</p>
                                <p className="text-sm text-gray-600">{trans('website.arrive15Before')}</p>
                            </div>
                        </div>
                        <div className="flex items-start space-x-3">
                            <div className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-sm font-bold text-white">
                                3
                            </div>
                            <div>
                                <p className="font-medium">{trans('website.contactSupport')}</p>
                                <p className="text-sm text-gray-600">{trans('website.ifYouHaveAnyQuestion')}</p>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </main>

            <Footer showPlanTrip={false} />
        </>
    );
}
