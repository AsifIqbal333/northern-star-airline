import InputError from '@/components/input-error';
import { CouponSVG } from '@/components/svgs';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import CartSteps from '@/components/website/cart-steps';
import Footer from '@/components/website/footer';
import Heading from '@/components/website/heading';
import Navbar from '@/components/website/navbar';
import PaymentProcessor from '@/components/website/payment-processor';
import Section from '@/components/website/section';
import { useDiscount } from '@/hooks/use-discount';
import { useOfferExpire } from '@/hooks/use-offer-expire';
import { shippingMethods } from '@/lib/data';
import { SharedData } from '@/types';
import { ShippingMethod } from '@/types/global';
import { CartProduct, Promotion } from '@/types/website';
import { Head, useForm, usePage } from '@inertiajs/react';
import axios from 'axios';
import { trans } from 'laravel-translator';
import { FormEventHandler, useEffect, useMemo, useState } from 'react';

interface DiscountCode {
    code: string;
    value: number;
}
type ShippingType = 'free' | 'express' | 'pickup';
interface FormData {
    cartIds: number[];
    total: number;
    firstName: string;
    lastName: string;
    phone: string;
    email: string;
    shippingStreetAddress: string;
    shippingCountry: string;
    shippingCity: string;
    shippingState: string;
    shippingZipCode: string;
    useDifferentBillingAddress: boolean;
    billingStreetAddress: string;
    billingCountry: string;
    billingCity: string;
    billingState: string;
    billingZipCode: string;
    shippingMethod: ShippingType;
    paymentMethod: 'credit-card' | 'paypal' | 'cash-on-delivery';
    cardholderName?: string;
    paymentIdentifier?: string; // This will store payment transaction ID
    cardNumber?: string;
    expirationDate?: string;
    cvc?: string;
}

interface PageProps extends SharedData {
    carts: CartProduct[];
    offer: Promotion | null;
}

export default function Checkout() {
    const { carts, offer } = usePage<PageProps>().props;
    const offerExpiresIn = useOfferExpire(offer);
    const { discountPrice } = useDiscount(offer, offerExpiresIn);
    const [products] = useState<CartProduct[]>(carts);
    const [couponCode, setCouponCode] = useState<string>('');
    const [appliedDiscount, setAppliedDiscount] = useState<DiscountCode | null>(null);
    const [shippingMethod, setShippingMethod] = useState<ShippingMethod>(shippingMethods[0]);
    const [message, setMessage] = useState<string>('');
    const [messageType, setMessageType] = useState<'success' | 'error'>('error');
    const [paymentCompleted, setPaymentCompleted] = useState(false);
    const [paymentData, setPaymentData] = useState<{
        paymentId?: string;
        transactionId?: string;
    } | null>(null);

    const { data, setData, post, errors, processing, reset } = useForm<Required<FormData>>({
        cartIds: products.map((item) => item.id),
        total: 0,
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
        shippingStreetAddress: '',
        shippingCountry: '',
        shippingCity: '',
        shippingState: '',
        shippingZipCode: '',
        useDifferentBillingAddress: false,
        billingStreetAddress: '',
        billingCountry: '',
        billingCity: '',
        billingState: '',
        billingZipCode: '',
        shippingMethod: 'free',
        paymentMethod: 'credit-card',
        cardholderName: '',
        paymentIdentifier: '',
        cardNumber: '',
        expirationDate: '',
        cvc: '',
    });

    const paymentMethods = [
        { label: trans('website.creditDebitCard'), value: 'credit-card' },
        { label: trans('website.paypal'), value: 'paypal' },
    ];

    // Calculate subtotal, discount, and total
    let subtotal = useMemo(() => products.reduce((sum, item) => sum + item.color.price * item.quantity, 0), [products]);
    subtotal = offerExpiresIn ? Number(discountPrice(subtotal)) : subtotal;
    subtotal += shippingMethod.cost;
    const discountAmount = appliedDiscount ? appliedDiscount.value : 0;
    const total = subtotal - discountAmount;

    useEffect(() => {
        setData('total', total);
    }, [total]);

    // Apply coupon code
    const applyCouponCode = async () => {
        if (!couponCode.trim()) {
            setMessage('Please enter a coupon code');
            setMessageType('error');
            return;
        }
        setMessage('');

        try {
            const response = await axios.post(route('coupon.apply'), {
                coupon_code: couponCode,
                total_amount: subtotal,
            });

            if (response.data.success && response.data.discount) {
                setAppliedDiscount({ code: response.data.coupon, value: response.data.discount });
            }
        } catch (error) {
            // @ts-expect-error error-handled
            if (error.response?.data) {
                // @ts-expect-error error-handled
                setMessage(error.response.data.message || 'Failed to validate coupon');
                setMessageType('error');
            } else {
                setMessage('Network error occurred');
                setMessageType('error');
            }
        }

        //  setMessage(errors.coupon_code || 'Failed to validate coupon');
        //                     setMessageType('error');

        // Example validation logic - in a real app, this would likely be an API call
        // if (discountCode === 'JenkinsWW') {
        //     setAppliedDiscount({ code: discountCode, value: 25.0 });
        // } else {
        //     // Handle invalid discount code
        //     alert('Invalid discount code');
        // }
    };

    // Remove applied discount
    const removeDiscount = () => {
        setAppliedDiscount(null);
        setDiscountCode('');
    };

    // Handle form field changes
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { value, type } = e.target as HTMLInputElement;
        const name = e.target.name as keyof FormData;
        setData(name, type === 'checkbox' ? (e.target as HTMLInputElement).checked : value);
    };

    // Handle form submission
    const handleSubmit: FormEventHandler = (e) => {
        e.preventDefault();
        post(route('shop-tigari.checkout.store'), {
            preserveScroll: true,
            onSuccess: () => {
                reset();
            },
        });
    };

    const handleShippingChange = (value: ShippingType) => {
        const method = shippingMethods.find((m) => m.value === value) as ShippingMethod;
        setShippingMethod(method);
        setData('shippingMethod', value);
    };

    // Add payment success handler
    const handlePaymentSuccess = (paymentResult: {
        paymentMethod: string;
        paymentId?: string;
        status: 'completed' | 'pending';
        transactionId?: string;
    }) => {
        setPaymentCompleted(true);
        setPaymentData({
            paymentId: paymentResult.paymentId,
            transactionId: paymentResult.transactionId,
        });

        // Update form data with payment identifier
        setData('paymentIdentifier', paymentResult.transactionId || paymentResult.paymentId || '');
    };

    // Add payment error handler
    const handlePaymentError = (error: string) => {
        alert(error); // You can replace this with a proper toast notification
    };

    return (
        <>
            <Head title={trans('website.checkoutTitle')}></Head>
            <header>
                <Navbar className="bg-theme-blue relative" />
            </header>
            <main className="mx-auto mt-10 mb-10 max-w-7xl px-5 xl:px-0">
                <Heading heading={trans('website.checkoutBannerTitle')} isCenter={true} />
                {/* Step Indicator */}
                <CartSteps currentStep="checkout" className="mt-10 mb-0" />

                <Section className="mt-0 lg:mt-3">
                    <form onSubmit={handleSubmit} className="flex flex-col gap-6 lg:flex-row">
                        {/* Left column - Customer Information */}
                        <div className="flex flex-1 flex-col gap-6">
                            {/* Contact Information */}
                            <div className="rounded-md border bg-white p-6">
                                <h2 className="mb-4 text-lg font-medium">{trans('website.contactInformation')}</h2>

                                <div className="mb-3 grid grid-cols-1 gap-4 md:grid-cols-2">
                                    <div className="">
                                        <Label htmlFor="firstName" className="text-sm font-normal text-gray-500">
                                            {trans('website.firstName')}
                                        </Label>
                                        <Input
                                            type="text"
                                            id="firstName"
                                            name="firstName"
                                            placeholder={trans('website.firstName')}
                                            value={data.firstName}
                                            onChange={handleInputChange}
                                            className="h-10"
                                        />
                                        <InputError className="mt-2" message={errors.firstName} />
                                    </div>
                                    <div className="">
                                        <Label htmlFor="lastName" className="text-sm font-normal text-gray-500">
                                            {trans('website.lastName')}
                                        </Label>
                                        <Input
                                            type="text"
                                            id="lastName"
                                            name="lastName"
                                            placeholder={trans('website.lastName')}
                                            value={data.lastName}
                                            onChange={handleInputChange}
                                            className="h-10"
                                        />
                                        <InputError className="mt-2" message={errors.lastName} />
                                    </div>
                                </div>

                                <div className="mb-3">
                                    <Label htmlFor="phone" className="text-sm font-normal text-gray-500">
                                        {trans('website.phoneNumber')}
                                    </Label>
                                    <Input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        placeholder={trans('website.phoneNumber')}
                                        value={data.phone}
                                        onChange={handleInputChange}
                                        className="h-10"
                                    />
                                    <InputError className="mt-2" message={errors.phone} />
                                </div>

                                <div>
                                    <Label htmlFor="email" className="text-sm font-normal text-gray-500">
                                        {trans('website.emailAddress')}
                                    </Label>
                                    <Input
                                        type="email"
                                        id="email"
                                        name="email"
                                        placeholder={trans('website.yourEmailAddress')}
                                        value={data.email}
                                        onChange={handleInputChange}
                                        className="h-10"
                                    />
                                    <InputError className="mt-2" message={errors.email} />
                                </div>
                            </div>

                            {/* Shipping Address */}
                            <div className="rounded-md border bg-white p-6">
                                <h2 className="mb-4 text-lg font-medium">{trans('website.shippingAddress')}</h2>

                                <div className="mb-3">
                                    <Label htmlFor="shippingStreetAddress" className="text-sm font-normal text-gray-500">
                                        {trans('website.streetAddress')} <span className="text-red-500">*</span>
                                    </Label>
                                    <Input
                                        type="text"
                                        id="shippingStreetAddress"
                                        name="shippingStreetAddress"
                                        placeholder={trans('website.streetAddress')}
                                        value={data.shippingStreetAddress}
                                        onChange={handleInputChange}
                                        className="h-10"
                                    />
                                    <InputError className="mt-2" message={errors.shippingStreetAddress} />
                                </div>

                                <div className="mb-3">
                                    <Label htmlFor="shippingCountry" className="text-sm font-normal text-gray-500">
                                        {trans('website.country')}
                                    </Label>
                                    <Input
                                        type="text"
                                        id="shippingCountry"
                                        name="shippingCountry"
                                        placeholder={trans('website.selectCountry')}
                                        value={data.shippingCountry}
                                        onChange={handleInputChange}
                                        className="h-10"
                                    />
                                    <InputError className="mt-2" message={errors.shippingCountry} />
                                </div>

                                <div className="mb-3">
                                    <Label htmlFor="shippingCity" className="text-sm font-normal text-gray-500">
                                        {trans('website.townCity')} <span className="text-red-500">*</span>
                                    </Label>
                                    <Input
                                        type="text"
                                        id="shippingCity"
                                        name="shippingCity"
                                        placeholder={trans('website.townCity')}
                                        value={data.shippingCity}
                                        onChange={handleInputChange}
                                        className="h-10"
                                    />
                                    <InputError className="mt-2" message={errors.shippingCity} />
                                </div>

                                <div className="mb-3 grid grid-cols-1 gap-4 md:grid-cols-2">
                                    <div>
                                        <Label htmlFor="shippingState" className="text-sm font-normal text-gray-500">
                                            {trans('website.state')}
                                        </Label>
                                        <Input
                                            type="text"
                                            id="shippingState"
                                            name="shippingState"
                                            placeholder={trans('website.state')}
                                            value={data.shippingState}
                                            onChange={handleInputChange}
                                            className="h-10"
                                        />
                                        <InputError className="mt-2" message={errors.shippingState} />
                                    </div>
                                    <div>
                                        <Label htmlFor="shippingZipCode" className="text-sm font-normal text-gray-500">
                                            {trans('website.zipCode')}
                                        </Label>
                                        <Input
                                            type="text"
                                            id="shippingZipCode"
                                            name="shippingZipCode"
                                            placeholder={trans('website.zipCode')}
                                            value={data.shippingZipCode}
                                            onChange={handleInputChange}
                                            className="h-10"
                                        />
                                        <InputError className="mt-2" message={errors.shippingZipCode} />
                                    </div>
                                </div>

                                <div className="flex items-center space-x-2">
                                    <Checkbox
                                        id="differentBilling"
                                        name="useDifferentBillingAddress"
                                        checked={data.useDifferentBillingAddress}
                                        onCheckedChange={(value: boolean) => setData('useDifferentBillingAddress', value)}
                                    />
                                    <Label htmlFor="differentBilling" className="text-sm font-normal text-gray-600">
                                        {trans('website.useDifferentAddress')}
                                    </Label>
                                </div>
                            </div>

                            {/* Billing Address */}
                            {data.useDifferentBillingAddress && (
                                <div className="rounded-md border bg-white p-6">
                                    <h2 className="mb-4 text-lg font-medium">{trans('website.billingAddress')}</h2>

                                    <div className="mb-3">
                                        <Label htmlFor="billingStreetAddress" className="text-sm font-normal text-gray-500">
                                            {trans('website.streetAddress')}
                                        </Label>
                                        <Input
                                            type="text"
                                            id="billingStreetAddress"
                                            name="billingStreetAddress"
                                            placeholder={trans('website.streetAddress')}
                                            value={data.billingStreetAddress}
                                            onChange={handleInputChange}
                                            className="h-10"
                                        />
                                        <InputError className="mt-2" message={errors.billingStreetAddress} />
                                    </div>

                                    <div className="mb-3">
                                        <Label htmlFor="billingCountry" className="text-sm font-normal text-gray-500">
                                            {trans('website.country')}
                                        </Label>
                                        <Input
                                            type="text"
                                            id="billingCountry"
                                            name="billingCountry"
                                            placeholder={trans('website.selectCountry')}
                                            value={data.billingCountry}
                                            onChange={handleInputChange}
                                            className="h-10"
                                        />
                                        <InputError className="mt-2" message={errors.billingCountry} />
                                    </div>

                                    <div className="mb-3">
                                        <Label htmlFor="billingCity" className="text-sm font-normal text-gray-500">
                                            {trans('website.townCity')}
                                        </Label>
                                        <Input
                                            type="text"
                                            id="billingCity"
                                            name="billingCity"
                                            placeholder={trans('website.townCity')}
                                            value={data.billingCity}
                                            onChange={handleInputChange}
                                            className="h-10"
                                        />
                                        <InputError className="mt-2" message={errors.billingCity} />
                                    </div>

                                    <div className="mb-3 grid grid-cols-1 gap-4 md:grid-cols-2">
                                        <div>
                                            <Label htmlFor="billingState" className="text-sm font-normal text-gray-500">
                                                {trans('website.state')}
                                            </Label>
                                            <Input
                                                type="text"
                                                id="billingState"
                                                name="billingState"
                                                placeholder={trans('website.state')}
                                                value={data.billingState}
                                                onChange={handleInputChange}
                                                className="h-10"
                                            />
                                            <InputError className="mt-2" message={errors.billingState} />
                                        </div>
                                        <div>
                                            <Label htmlFor="billingZipCode" className="text-sm font-normal text-gray-500">
                                                {trans('website.zipCode')}
                                            </Label>
                                            <Input
                                                type="text"
                                                id="billingZipCode"
                                                name="billingZipCode"
                                                placeholder={trans('website.zipCode')}
                                                value={data.billingZipCode}
                                                onChange={handleInputChange}
                                                className="h-10"
                                            />
                                            <InputError className="mt-2" message={errors.billingZipCode} />
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Payment Method */}
                            <div className="rounded-md border bg-white p-6">
                                <h2 className="mb-4 text-lg font-medium">{trans('website.paymentMethod')}</h2>

                                <RadioGroup
                                    defaultValue={data.paymentMethod}
                                    onValueChange={(value: 'credit-card' | 'paypal') => setData('paymentMethod', value)}
                                    className="mt-3"
                                >
                                    {paymentMethods.map((method) => (
                                        <Label
                                            key={method.value}
                                            className="flex cursor-pointer items-center space-x-2 rounded-md border p-4 font-normal text-gray-500"
                                        >
                                            <RadioGroupItem value={method.value} id={method.value} />
                                            <span>{method.label}</span>
                                        </Label>
                                    ))}
                                </RadioGroup>

                                {data.paymentMethod === 'credit-card' && (
                                    <div className="mt-4 space-y-4 border-t pt-3">
                                        <div>
                                            <Label htmlFor="cardNumber" className="text-sm font-normal text-gray-500">
                                                {trans('website.cardNumber')}
                                            </Label>
                                            <Input
                                                type="text"
                                                id="cardNumber"
                                                name="cardNumber"
                                                placeholder="1234 1234 1234 1234"
                                                value={data.cardNumber}
                                                onChange={handleInputChange}
                                                className="h-10"
                                            />
                                        </div>

                                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                            <div>
                                                <Label htmlFor="expirationDate" className="text-sm font-normal text-gray-500">
                                                    {trans('website.expirationDate')}
                                                </Label>
                                                <Input
                                                    type="text"
                                                    id="expirationDate"
                                                    name="expirationDate"
                                                    placeholder={trans('website.monthYear')}
                                                    value={data.expirationDate}
                                                    onChange={handleInputChange}
                                                    className="h-10"
                                                />
                                            </div>
                                            <div>
                                                <Label htmlFor="cvc" className="text-sm font-normal text-gray-500">
                                                    {trans('website.cvc')}
                                                </Label>
                                                <Input
                                                    type="text"
                                                    id="cvc"
                                                    name="cvc"
                                                    placeholder={trans('website.cvcCode')}
                                                    value={data.cvc}
                                                    onChange={handleInputChange}
                                                    className="h-10"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <div className="hidden lg:block">
                                <Button variant="theme" className="w-full py-5" type="submit" disabled={processing}>
                                    {trans('website.placeOrder')}
                                </Button>
                            </div>

                            <PaymentProcessor
                                data={{
                                    paymentMethod: data.paymentMethod,
                                    cardholderName: data.cardholderName,
                                }}
                                setData={(field, value) => setData(field, value)}
                                errors={{
                                    paymentMethod: errors.paymentMethod,
                                    cardholderName: errors.cardholderName,
                                }}
                                total={total}
                                processing={processing}
                                onPaymentSuccess={handlePaymentSuccess}
                                onPaymentError={handlePaymentError}
                            />

                            <Button
                                variant="theme"
                                className="w-full py-5"
                                type="submit"
                                disabled={processing || (data.paymentMethod !== 'cash-on-delivery' && !paymentCompleted)}
                            >
                                {paymentCompleted && data.paymentMethod !== 'cash-on-delivery'
                                    ? trans('website.placeOrder')
                                    : data.paymentMethod === 'cash-on-delivery'
                                      ? trans('website.placeOrder')
                                      : trans('website.completePaymentFirst')}
                            </Button>
                        </div>

                        {/* Right column - Order Summary */}
                        <div className="w-full lg:max-w-md">
                            <div className="rounded-md border bg-white p-6">
                                <h2 className="mb-6 text-lg font-medium">{trans('website.orderSummary')}</h2>

                                {/* Product list */}
                                <div className="mb-6 space-y-6">
                                    {products.map((item) => (
                                        <div key={item.id} className="flex items-center">
                                            <div className="mr-4 h-20 w-20 flex-shrink-0">
                                                <img src={item.thumbnail} alt={item.product} className="h-full w-full object-cover" />
                                            </div>

                                            <div className="flex-1">
                                                <div className="mb-1 flex justify-between">
                                                    <h3 className="font-medium">{item.product}</h3>
                                                    {!offerExpiresIn ? (
                                                        <span>${item.color.price.toFixed(2)}</span>
                                                    ) : (
                                                        <div className="flex items-center gap-1">
                                                            <span>${discountPrice(item.color.price)}</span>
                                                            <span className="text-sm text-gray-500 line-through">${item.color.price.toFixed(2)}</span>
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="flex flex-wrap justify-between gap-2">
                                                    <p className="mb-2 text-sm text-gray-500">
                                                        {trans('website.color')}: {item.color.name}
                                                    </p>
                                                    <p className="mb-2 text-sm text-gray-500">
                                                        {trans('website.quantity')}: {item.quantity}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Discount code input */}
                                <div className="mb-6">
                                    <div className="flex gap-2">
                                        <Input
                                            type="text"
                                            value={couponCode}
                                            onChange={(e) => setCouponCode(e.target.value)}
                                            placeholder={trans('website.input')}
                                            className="h-10 flex-1 rounded-l-md border p-2"
                                            disabled={!!appliedDiscount}
                                        />
                                        <Button type="button" variant="theme" onClick={applyCouponCode} disabled={!!appliedDiscount}>
                                            {trans('website.apply')}
                                        </Button>
                                    </div>
                                    {messageType === 'error' && <InputError className="mt-2" message={message} />}
                                </div>

                                {/* Applied discount */}
                                {appliedDiscount && (
                                    <div className="mb-4 flex items-center justify-between text-sm">
                                        <div className="flex items-center">
                                            {/* <span className="mr-2">🎟️</span> */}
                                            <span className="mr-2">
                                                <CouponSVG width={18} height={18} />
                                            </span>
                                            <span>{appliedDiscount.code}</span>
                                        </div>
                                        <button type="button" onClick={removeDiscount} className="text-green-500 hover:underline">
                                            -${appliedDiscount.value.toFixed(2)} (Remove)
                                        </button>
                                    </div>
                                )}

                                {/* Summary calculation */}
                                <div className="mt-4border-t pt-4">
                                    {/* Shipping Options */}
                                    <span className="mb-1 block">{trans('website.shipping')}</span>
                                    <RadioGroup value={shippingMethod.value} onValueChange={handleShippingChange}>
                                        {shippingMethods.map((item) => (
                                            <div key={item.value} className="flex items-center justify-between rounded-md border p-3">
                                                <div className="flex items-center space-x-2">
                                                    <RadioGroupItem value={item.value} id={item.value} />
                                                    <Label htmlFor={item.value}>{item.label}</Label>
                                                </div>
                                                <span className="text-gray-500">${item.cost.toFixed(2)}</span>
                                            </div>
                                        ))}
                                    </RadioGroup>
                                    {/* <div className="mb-2 flex justify-between pb-2 text-sm">
                                    <span>{trans('website.shipping')}</span>
                                    <span className="font-medium">{trans('website.free')}</span>
                                </div> */}

                                    <div className="mt-3 flex justify-between border-t pt-3 text-sm">
                                        <span>{trans('website.subTotal')}</span>
                                        <span className="font-medium">${subtotal.toFixed(2)}</span>
                                    </div>

                                    <div className="mt-4 flex justify-between border-t pt-2 font-medium">
                                        <span>{trans('website.total')}</span>
                                        <span className="font-medium">${total.toFixed(2)}</span>
                                    </div>
                                </div>
                            </div>

                            <Button variant="theme" className="mt-5 w-full py-5 lg:hidden" type="submit" disabled={processing}>
                                {trans('website.placeOrder')}
                            </Button>
                        </div>
                    </form>
                </Section>
            </main>
            <Footer showPlanTrip={true} />
        </>
    );
}
