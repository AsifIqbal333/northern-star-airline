import { Button } from '@/components/ui/button';
import CartSteps from '@/components/website/cart-steps';
import Footer from '@/components/website/footer';
import Heading from '@/components/website/heading';
import Navbar from '@/components/website/navbar';
import { SharedData } from '@/types';
import { Head, router, usePage } from '@inertiajs/react';
import { trans } from 'laravel-translator';

interface PageProps extends SharedData {
    order: {
        order_number: string;
        tracking_number: string;
        total: string;
        status: string;
        payment_method: string;
        shipping_method: string;
        date: string;
        products: {
            id: number;
            name: string;
            image: string;
            quantity: number;
        }[];
    };
}
export default function OrderSummary() {
    const { order } = usePage<PageProps>().props;

    return (
        <>
            <Head title={trans('website.completeTitle')}></Head>
            <header>
                <Navbar className="bg-theme-blue relative" />
            </header>
            <main className="mx-auto mt-10 mb-10 max-w-7xl px-5 md:px-0">
                <Heading heading={trans('website.completeBannerTitle')} isCenter={true} />

                {/* Step Indicator */}
                <CartSteps currentStep="complete" className="mt-10 mb-0" />

                <div className="mx-auto mt-10 w-full max-w-md rounded-lg bg-white p-8 shadow-md">
                    <div className="mb-6 text-center">
                        <p className="mb-1 text-lg text-gray-700">{trans('website.thankYou')} 🎉</p>
                        <h2 className="text-2xl font-medium text-gray-900">{trans('website.orderReceived')}</h2>
                    </div>

                    <div className="mb-8 flex flex-wrap items-center justify-center gap-6">
                        {order.products.map((product) => (
                            <div key={product.id} className="relative">
                                {/* bg-gray-100 */}
                                <div className="flex h-20 w-20 items-center justify-center rounded bg-gray-100 p-1">
                                    <img src={product.image} alt={product.name} className="max-h-full max-w-full object-contain" />
                                </div>
                                <div className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-gray-900 text-xs text-white">
                                    {product.quantity}
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mb-6 space-y-3">
                        <div className="flex justify-between text-sm">
                            <p className="text-gray-500">{trans('website.orderCode')}:</p>
                            <p className="font-medium text-gray-900">{order.order_number}</p>
                        </div>
                        <div className="flex justify-between text-sm">
                            <p className="text-gray-500">{trans('website.trackingNumber')}:</p>
                            <p className="font-medium text-gray-900">{order.tracking_number}</p>
                        </div>
                        <div className="flex justify-between text-sm">
                            <p className="text-gray-500">{trans('website.date')}:</p>
                            <p className="font-medium text-gray-900">{order.date}</p>
                        </div>
                        <div className="flex justify-between text-sm">
                            <p className="text-gray-500">{trans('website.total')}:</p>
                            <p className="font-medium text-gray-900">{order.total}</p>
                        </div>
                        <div className="flex justify-between text-sm">
                            <p className="text-gray-500">{trans('website.paymentMethod')}:</p>
                            <p className="font-medium text-gray-900">{order.payment_method}</p>
                        </div>
                        <div className="flex justify-between text-sm">
                            <p className="text-gray-500">{trans('website.shippingMethod')}:</p>
                            <p className="font-medium text-gray-900">{order.shipping_method}</p>
                        </div>
                    </div>

                    {/* <Button variant="theme" className="w-full rounded-full font-medium" onClick={handleViewHistory}>
                        {trans('website.purchaseHistory')}
                    </Button> */}
                    <Button variant="theme" className="w-full rounded-full font-medium" onClick={() => router.get(route('shop-tigari'))}>
                        {trans('website.continueShopping')}
                    </Button>
                </div>
            </main>
            <Footer showPlanTrip={true} />
        </>
    );
}
