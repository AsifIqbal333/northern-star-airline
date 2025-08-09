import EmptyCard from '@/components/website/empty-card';
import Footer from '@/components/website/footer';
import Navbar from '@/components/website/navbar';
import { ShoppingCart } from '@/components/website/shopping-cart';
import { useOfferExpire } from '@/hooks/use-offer-expire';
import { SharedData } from '@/types';
import { CartStep } from '@/types/global';
import { CartProduct, Promotion } from '@/types/website';
import { Head, router, usePage } from '@inertiajs/react';
import { trans } from 'laravel-translator';
import { useState } from 'react';

interface PageProps extends SharedData {
    carts: CartProduct[];
    offer: Promotion | null;
}

export default function Cart() {
    const { carts, offer } = usePage<PageProps>().props;

    const offerExpiresIn = useOfferExpire(offer);
    const [currentStep] = useState<CartStep>('cart');
    const [products, setProducts] = useState<CartProduct[]>(carts);

    const handleUpdateQuantity = (productId: number, newQuantity: number) => {
        setProducts(products.map((product) => (product.id === productId ? { ...product, quantity: newQuantity } : product)));
        router.post(
            route('shop-tigari.cart.update', {
                cart: productId,
                quantity: newQuantity,
            }),
        );
    };

    const handleRemoveProduct = (productId: number) => {
        setProducts(products.filter((product) => product.id !== productId));
        router.post(route('shop-tigari.cart.destroy', productId));
    };

    return (
        <>
            <Head title={trans('website.cartTitle')}></Head>
            <header>
                <Navbar className="bg-theme-blue relative" />
            </header>
            <main className="mx-auto mt-10 mb-10 max-w-7xl px-5 xl:px-0">
                {carts.length == 0 ? (
                    <EmptyCard
                        title={trans('website.emptyCartTitle')}
                        description={trans('website.emptyCartDescription')}
                        icon="🛒"
                        actionText={trans('website.emptyCartAction')}
                        onAction={() => router.get(route('shop-tigari'))}
                    />
                ) : (
                    <ShoppingCart
                        products={products}
                        offer={offer}
                        offerExpiresIn={offerExpiresIn}
                        currentStep={currentStep}
                        onUpdateQuantity={handleUpdateQuantity}
                        onRemoveProduct={handleRemoveProduct}
                    />
                )}
            </main>
            <Footer showPlanTrip={true} />
        </>
    );
}
