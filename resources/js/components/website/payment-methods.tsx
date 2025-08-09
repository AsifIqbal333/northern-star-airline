import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { trans } from 'laravel-translator';
import { useEffect, useState } from 'react';

// Types
export interface PaymentFormData {
    paymentMethod: 'credit-card' | 'paypal' | 'cash-on-delivery';
    cardNumber?: string;
    expirationDate?: string;
    cvc?: string;
    cardholderName?: string;
}

interface PaymentProcessorProps {
    data: PaymentFormData;
    setData: (field: keyof PaymentFormData, value: string | boolean) => void;
    errors: Partial<Record<keyof PaymentFormData, string>>;
    total: number;
    processing: boolean;
    onPaymentSuccess: (paymentData: PaymentResult) => void;
    onPaymentError: (error: string) => void;
}

interface PaymentResult {
    paymentMethod: string;
    paymentId?: string;
    status: 'completed' | 'pending';
    transactionId?: string;
}

interface StripeCardElement {
    mount: (element: string | HTMLElement) => void;
    unmount: () => void;
    on: (event: string, handler: (event: { error?: { message: string } }) => void) => void;
}

interface StripeElements {
    create: (type: string, options?: Record<string, unknown>) => StripeCardElement;
}

interface Stripe {
    elements: () => StripeElements;
    confirmCardPayment: (
        clientSecret: string,
        options: {
            payment_method: {
                card: StripeCardElement;
                billing_details?: {
                    name?: string;
                    email?: string;
                };
            };
        },
    ) => Promise<{
        error?: { message: string };
        paymentIntent?: { id: string; status: string };
    }>;
}

interface PayPalButtonsComponentProps {
    createOrder: () => Promise<string>;
    onApprove: (data: { orderID: string }) => Promise<void>;
    onError: (error: Error) => void;
    style?: {
        layout?: string;
        color?: string;
        shape?: string;
        label?: string;
    };
}

declare global {
    interface Window {
        Stripe: (publishableKey: string) => Stripe;
        paypal: {
            Buttons: (props: PayPalButtonsComponentProps) => {
                render: (selector: string) => void;
            };
        };
    }
}

export default function PaymentProcessor({ data, setData, errors, total, processing, onPaymentSuccess, onPaymentError }: PaymentProcessorProps) {
    const [stripe, setStripe] = useState<Stripe | null>(null);
    const [cardElement, setCardElement] = useState<StripeCardElement | null>(null);
    const [paypalLoaded, setPaypalLoaded] = useState(false);
    const [stripeLoaded, setStripeLoaded] = useState(false);
    const [paymentProcessing, setPaymentProcessing] = useState(false);

    const paymentMethods = [
        { label: trans('website.creditDebitCard'), value: 'credit-card' as const },
        { label: trans('website.paypal'), value: 'paypal' as const },
        { label: trans('website.cashOnDelivery'), value: 'cash-on-delivery' as const },
    ];

    // Load Stripe
    useEffect(() => {
        const loadStripe = async () => {
            if (!window.Stripe) {
                const script = document.createElement('script');
                script.src = 'https://js.stripe.com/v3/';
                script.onload = () => {
                    const stripeInstance = window.Stripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || 'pk_test_your_stripe_key');
                    setStripe(stripeInstance);
                    setStripeLoaded(true);
                };
                document.head.appendChild(script);
            } else {
                const stripeInstance = window.Stripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || 'pk_test_your_stripe_key');
                setStripe(stripeInstance);
                setStripeLoaded(true);
            }
        };

        loadStripe();
    }, []);

    // Load PayPal
    useEffect(() => {
        const loadPayPal = () => {
            if (!window.paypal) {
                const script = document.createElement('script');
                script.src = `https://www.paypal.com/sdk/js?client-id=${process.env.REACT_APP_PAYPAL_CLIENT_ID || 'your_paypal_client_id'}&currency=USD`;
                script.onload = () => setPaypalLoaded(true);
                document.head.appendChild(script);
            } else {
                setPaypalLoaded(true);
            }
        };

        if (data.paymentMethod === 'paypal') {
            loadPayPal();
        }
    }, [data.paymentMethod]);

    // Setup Stripe Elements
    useEffect(() => {
        if (stripe && data.paymentMethod === 'credit-card' && stripeLoaded) {
            const elements = stripe.elements();
            const card = elements.create('card', {
                style: {
                    base: {
                        fontSize: '16px',
                        color: '#424770',
                        '::placeholder': {
                            color: '#aab7c4',
                        },
                    },
                },
            });

            card.mount('#card-element');
            setCardElement(card);

            card.on('change', (event) => {
                if (event.error) {
                    onPaymentError(event.error.message);
                }
            });

            return () => {
                card.unmount();
            };
        }
    }, [stripe, data.paymentMethod, stripeLoaded]);

    // Setup PayPal
    useEffect(() => {
        if (paypalLoaded && data.paymentMethod === 'paypal') {
            const paypalButton = window.paypal.Buttons({
                createOrder: async () => {
                    try {
                        const response = await fetch('/api/paypal/create-order', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                            },
                            body: JSON.stringify({
                                amount: total.toFixed(2),
                                currency: 'USD',
                            }),
                        });
                        const order = await response.json();
                        return order.id;
                    } catch (error) {
                        onPaymentError('Failed to create PayPal order');
                        throw error;
                    }
                },
                onApprove: async (data) => {
                    try {
                        const response = await fetch('/api/paypal/capture-order', {
                            method: 'POST',
                            headers: {
                                'Content-Type': 'application/json',
                                'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                            },
                            body: JSON.stringify({
                                orderID: data.orderID,
                            }),
                        });
                        const details = await response.json();

                        onPaymentSuccess({
                            paymentMethod: 'paypal',
                            paymentId: details.id,
                            status: 'completed',
                            transactionId: details.purchase_units[0].payments.captures[0].id,
                        });
                    } catch (error: unknown) {
                        console.error(error);
                        onPaymentError('Failed to capture PayPal payment');
                    }
                },
                onError: (error: unknown) => {
                    console.error(error);
                    onPaymentError('PayPal payment failed');
                },
            });

            paypalButton.render('#paypal-button-container');
        }
    }, [paypalLoaded, data.paymentMethod, total]);

    const handleStripePayment = async () => {
        if (!stripe || !cardElement) {
            onPaymentError('Stripe not loaded');
            return;
        }

        setPaymentProcessing(true);

        try {
            // Create payment intent
            const response = await fetch('/api/stripe/create-payment-intent', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
                },
                body: JSON.stringify({
                    amount: Math.round(total * 100), // Convert to cents
                    currency: 'usd',
                }),
            });

            const { client_secret } = await response.json();

            // Confirm payment
            const result = await stripe.confirmCardPayment(client_secret, {
                payment_method: {
                    card: cardElement,
                    billing_details: {
                        name: data.cardholderName,
                    },
                },
            });

            if (result.error) {
                onPaymentError(result.error.message);
            } else if (result.paymentIntent) {
                onPaymentSuccess({
                    paymentMethod: 'credit-card',
                    paymentId: result.paymentIntent.id,
                    status: 'completed',
                    transactionId: result.paymentIntent.id,
                });
            }
        } catch (error: unknown) {
            console.error(error);
            onPaymentError('Payment failed');
        } finally {
            setPaymentProcessing(false);
        }
    };

    const handleCashOnDelivery = () => {
        onPaymentSuccess({
            paymentMethod: 'cash-on-delivery',
            status: 'pending',
        });
    };

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setData(name as keyof PaymentFormData, value);
    };

    const isPaymentReady = () => {
        switch (data.paymentMethod) {
            case 'credit-card':
                return stripeLoaded && cardElement;
            case 'paypal':
                return paypalLoaded;
            case 'cash-on-delivery':
                return true;
            default:
                return false;
        }
    };

    return (
        <div className="rounded-md border bg-white p-6">
            <h2 className="mb-4 text-lg font-medium">{trans('website.paymentMethod')}</h2>

            <RadioGroup
                value={data.paymentMethod}
                onValueChange={(value: 'credit-card' | 'paypal' | 'cash-on-delivery') => setData('paymentMethod', value)}
                className="mt-3"
            >
                {paymentMethods.map((method) => (
                    <Label key={method.value} className="flex cursor-pointer items-center space-x-2 rounded-md border p-4 font-normal text-gray-500">
                        <RadioGroupItem value={method.value} id={method.value} />
                        <span>{method.label}</span>
                    </Label>
                ))}
            </RadioGroup>

            {/* Credit Card Form */}
            {data.paymentMethod === 'credit-card' && (
                <div className="mt-4 space-y-4 border-t pt-3">
                    <div>
                        <Label htmlFor="cardholderName" className="text-sm font-normal text-gray-500">
                            {trans('website.cardholderName')}
                        </Label>
                        <Input
                            type="text"
                            id="cardholderName"
                            name="cardholderName"
                            placeholder="John Doe"
                            value={data.cardholderName || ''}
                            onChange={handleInputChange}
                            className="h-10"
                        />
                        <InputError className="mt-2" message={errors.cardholderName} />
                    </div>

                    <div>
                        <Label className="text-sm font-normal text-gray-500">{trans('website.cardInformation')}</Label>
                        <div id="card-element" className="mt-1 rounded-md border p-3">
                            {/* Stripe Elements will mount here */}
                        </div>
                        <InputError className="mt-2" message={errors.cardNumber} />
                    </div>

                    <Button
                        type="button"
                        onClick={handleStripePayment}
                        disabled={!isPaymentReady() || paymentProcessing || processing}
                        variant="theme"
                        className="w-full"
                    >
                        {paymentProcessing ? 'Processing...' : `Pay $${total.toFixed(2)}`}
                    </Button>
                </div>
            )}

            {/* PayPal */}
            {data.paymentMethod === 'paypal' && (
                <div className="mt-4 border-t pt-3">
                    <div id="paypal-button-container">{!paypalLoaded && <div className="py-4 text-center">Loading PayPal...</div>}</div>
                </div>
            )}

            {/* Cash on Delivery */}
            {data.paymentMethod === 'cash-on-delivery' && (
                <div className="mt-4 border-t pt-3">
                    <div className="rounded-md bg-gray-50 p-4">
                        <p className="text-sm text-gray-600">{trans('website.cashOnDeliveryDescription')}</p>
                    </div>
                    <Button type="button" onClick={handleCashOnDelivery} disabled={processing} variant="theme" className="mt-4 w-full">
                        {trans('website.confirmOrder')}
                    </Button>
                </div>
            )}
        </div>
    );
}
