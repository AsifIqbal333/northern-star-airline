import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import Heading from '@/components/website/heading';
import { useDiscount } from '@/hooks/use-discount';
import { TimeLeft } from '@/types';
import { CartStep } from '@/types/global';
import { CartProduct, Promotion } from '@/types/website';
import { Link } from '@inertiajs/react';
import { trans } from 'laravel-translator';
import { X } from 'lucide-react';
import CartSteps from './cart-steps';
import OfferExpiresIn from './offer-expire-in';

interface ShoppingCartProps {
    products: CartProduct[];
    currentStep: CartStep;
    onUpdateQuantity: (productId: number, newQuantity: number) => void;
    onRemoveProduct: (productId: number) => void;
    offer: Promotion | null;
    offerExpiresIn: TimeLeft | null;
}

export const ShoppingCart = ({ products, offer, offerExpiresIn, currentStep = 'cart', onUpdateQuantity, onRemoveProduct }: ShoppingCartProps) => {
    // get discount price if applicable
    const { discountPrice } = useDiscount(offer, offerExpiresIn);

    const subtotal = products.reduce(
        (acc, product) => acc + (offerExpiresIn ? Number(discountPrice(product.color.price)) : product.color.price) * product.quantity,
        0,
    );

    const shippingCost = 0;
    const total = subtotal + shippingCost;

    return (
        <>
            <Heading heading={trans('website.cartBannerTitle')} isCenter={true} />

            {/* Step Indicator */}
            <CartSteps currentStep={currentStep} className="mt-10" />

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead className="w-1/3">{trans('website.product')}</TableHead>
                                <TableHead className="w-1/6 text-center">{trans('website.quantity')}</TableHead>
                                <TableHead className="w-1/6 text-center">{trans('website.price')}</TableHead>
                                <TableHead className="w-1/6 text-center">{trans('website.subTotal')}</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {products.map((item) => {
                                const outOfStock = item.color.stock == 0;
                                const discountedPrice = discountPrice(item.color.price);
                                const price = (offerExpiresIn ? discountedPrice : item.color.price) as number;

                                return (
                                    <TableRow key={item.id}>
                                        <TableCell>
                                            <div className="flex items-center space-x-4">
                                                <div className="h-16 w-16 overflow-hidden rounded-md bg-gray-100 p-1">
                                                    <img src={item.thumbnail} alt={item.product} className="h-full w-full object-contain" />
                                                </div>
                                                <div className="space-y-2">
                                                    <div className="font-medium">{item.product}</div>
                                                    <div className="text-sm text-gray-500">Color: {item.color.name}</div>
                                                    <button
                                                        className="mt-1 flex cursor-pointer items-center text-sm text-gray-500 hover:text-red-500"
                                                        onClick={() => onRemoveProduct(item.id)}
                                                    >
                                                        <X size={16} className="mr-1" /> {trans('website.remove')}
                                                    </button>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-center">
                                            <div className="flex items-center justify-center">
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    className="h-8 w-8 rounded-md"
                                                    onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                                                    disabled={outOfStock}
                                                >
                                                    -
                                                </Button>
                                                <span className="mx-2 w-8 text-center">{item.quantity}</span>
                                                <Button
                                                    variant="outline"
                                                    size="sm"
                                                    className="h-8 w-8 rounded-md"
                                                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                                    disabled={outOfStock || item.color.stock == item.quantity}
                                                >
                                                    +
                                                </Button>
                                            </div>
                                        </TableCell>
                                        <TableCell className="text-center">
                                            ${price}
                                            {offerExpiresIn && <p className="text-gray-500 line-through">${item.color.price.toFixed(2)}</p>}
                                        </TableCell>
                                        <TableCell className="text-center">${(price * item.quantity).toFixed(2)}</TableCell>
                                    </TableRow>
                                );
                            })}
                        </TableBody>
                    </Table>

                    {/* Coupon Section */}
                    {/* <div className="mt-8">
                        <h3 className="mb-2 font-medium">{trans('website.haveACoupon')}</h3>
                        <p className="mb-2 text-sm text-gray-500">{trans('website.addYourCode')}</p>
                        <div className="flex space-x-2">
                            <div className="relative flex-grow">
                                <Input
                                    placeholder={trans('website.couponCode')}
                                    value={couponCode}
                                    onChange={(e) => setCouponCode(e.target.value)}
                                    className="pr-10"
                                />
                            </div>
                            <Button onClick={handleApplyCoupon}>{trans('website.apply')}</Button>
                        </div>
                    </div> */}
                </div>

                <div className="lg:col-span-1">
                    <div className="rounded-lg border p-6">
                        <h2 className="mb-6 text-lg font-medium">{trans('website.cartSummary')}</h2>
                        {offerExpiresIn && <OfferExpiresIn offer={offer} offerExpiresIn={offerExpiresIn} />}

                        {/* Totals */}
                        <div className="mb-2 flex justify-between">
                            <span className="text-gray-600">{trans('website.subTotal')}</span>
                            <span>${subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex items-center justify-between border-t pt-2 text-lg font-medium">
                            <span>{trans('website.total')}</span>
                            <span>${total.toFixed(2)}</span>
                        </div>

                        {/* Checkout Button */}
                        <Link href={route('shop-tigari.checkout')}>
                            {/* onClick={onCheckout} */}
                            <Button variant="theme" className="mt-6 w-full">
                                {trans('website.checkout')}
                            </Button>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
};
