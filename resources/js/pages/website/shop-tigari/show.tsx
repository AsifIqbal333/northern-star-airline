import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Footer from '@/components/website/footer';
import Heading from '@/components/website/heading';
import Navbar from '@/components/website/navbar';
import OfferExpiresIn from '@/components/website/offer-expire-in';
import { useDiscount } from '@/hooks/use-discount';
import { useOfferExpire } from '@/hooks/use-offer-expire';
import { SharedData } from '@/types';
import { Product, ProductColor, Promotion } from '@/types/website';
import { Head, router, usePage } from '@inertiajs/react';
import { trans } from 'laravel-translator';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useCallback, useState } from 'react';

interface PageProps extends SharedData {
    product: Product;
    offer: Promotion | null;
}

export default function ProductShow() {
    const { product, offer } = usePage<PageProps>().props;

    const [currentImageIndex, setCurrentImageIndex] = useState<number>(0);
    const [quantity, setQuantity] = useState<number>(1);
    const [selectedColor, setSelectedColor] = useState<ProductColor>(product.colors[0]);
    const offerExpiresIn = useOfferExpire(offer);
    const { discountValue, discountPrice } = useDiscount(offer, offerExpiresIn);

    // Image carousel controls
    const goToNextImage = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex === product.images.length - 1 ? 0 : prevIndex + 1));
    };

    const goToPrevImage = () => {
        setCurrentImageIndex((prevIndex) => (prevIndex === 0 ? product.images.length - 1 : prevIndex - 1));
    };

    const handleThumbnailClick = (index: number) => {
        setCurrentImageIndex(index);
    };

    const handleColorSelect = (color: ProductColor) => {
        setSelectedColor(color);
    };

    const handleQuantityChange = (amount: number) => {
        const newQuantity = quantity + amount;
        if (newQuantity >= 1) {
            setQuantity(newQuantity);
        }
    };

    const handleInputQuantityChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseInt(e.target.value);
        if (!isNaN(value) && value >= 1) {
            setQuantity(value);
        }
    };

    // Render stars based on rating
    const renderStars = useCallback(() => {
        const stars = [];
        for (let i = 0; i < 5; i++) {
            stars.push(
                <span key={i} className={`${i < product.rating ? 'text-yellow-400' : 'text-gray-300'}`}>
                    ★
                </span>,
            );
        }
        return stars;
    }, [product.rating]);

    const outOfStock = selectedColor.stock == 0;

    const addToCart = async () => {
        router.post(
            route('shop-tigari.cart.store'),
            {
                product_id: product.id,
                color_id: selectedColor.id,
                quantity: quantity,
            },
            {
                onSuccess: () => {},
            },
        );
    };

    return (
        <>
            <Head title={trans('website.productTitle')}></Head>
            <header>
                <Navbar className="bg-theme-blue relative" />
            </header>
            <main className="mx-auto mt-10 mb-10 max-w-7xl px-5 md:px-0">
                <Heading heading={trans('website.productBannerTitle')} isCenter={true} />

                {/*  product details */}
                <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
                    {/* Product Images Section */}
                    <div className="space-y-4">
                        {/* Main image with new tag and discount */}
                        <div className="relative overflow-hidden rounded-lg bg-gray-100">
                            <div className="absolute top-4 left-4 flex flex-col gap-1">
                                {product.isNew && (
                                    <Badge className="z-10 bg-white px-2.5 py-0.5 text-sm font-semibold text-black">{trans('website.new')}</Badge>
                                )}
                                {/* absolute top-4 left-16  */}
                                {offerExpiresIn && (
                                    <Badge className="z-10 bg-emerald-500 px-2.5 py-0.5 text-sm font-semibold text-white">-{discountValue()}</Badge>
                                )}
                            </div>

                            {/* current product image */}
                            <div className="relative">
                                <img
                                    src={product.images[currentImageIndex] || '/api/placeholder/500/500'}
                                    alt={product.name}
                                    className="h-72 w-full object-contain md:h-96"
                                />

                                {/* Navigation buttons */}
                                <button
                                    onClick={goToPrevImage}
                                    className="absolute top-1/2 left-2 -translate-y-1/2 transform cursor-pointer rounded-full bg-white p-2 shadow-md"
                                >
                                    <span className="sr-only">{trans('website.previous')}</span>
                                    <ChevronLeft size={18} />
                                </button>
                                <button
                                    onClick={goToNextImage}
                                    className="absolute top-1/2 right-2 -translate-y-1/2 transform cursor-pointer rounded-full bg-white p-2 shadow-md"
                                >
                                    <span className="sr-only">{trans('website.next')}</span>
                                    <ChevronRight size={18} />
                                </button>
                            </div>
                        </div>

                        {/* Thumbnail images */}
                        <div className="flex space-x-2 overflow-x-auto pb-2">
                            {product.images.map((image, index) => (
                                <button
                                    key={image}
                                    className={`h-24 w-24 flex-shrink-0 border-2 ${currentImageIndex === index ? 'border-black' : 'border-gray-200'}`}
                                    onClick={() => handleThumbnailClick(index)}
                                >
                                    <img src={image} alt={'product image'} className="h-full w-full object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Product Details Section */}
                    <div>
                        <div className="mb-2 flex items-center">
                            <div className="flex text-lg">{renderStars()}</div>
                            <span className="ml-2 text-sm text-gray-600">
                                {product.reviewCount} {trans('website.reviews')}
                            </span>
                        </div>

                        <h2 className="mb-2 text-3xl font-bold">{product.name}</h2>

                        <p className="mb-4 text-gray-600">{product.excerpt}</p>

                        <div className="mb-6 flex items-center space-x-3">
                            {!offerExpiresIn ? (
                                <span className="text-2xl font-bold">${selectedColor.price.toFixed(2)}</span>
                            ) : (
                                <>
                                    <span className="text-2xl font-bold">${discountPrice(selectedColor.price)}</span>
                                    <span className="text-gray-500 line-through">${selectedColor.price.toFixed(2)}</span>
                                </>
                            )}
                        </div>

                        {offerExpiresIn && <OfferExpiresIn offer={offer} offerExpiresIn={offerExpiresIn} />}

                        <div className="mb-6">
                            <p className="mb-2 text-gray-700">{trans('website.measurements')}</p>
                            <p className="font-medium">{product.measurement}</p>
                        </div>

                        <div className="mb-6">
                            <div className="mb-2 flex items-center">
                                <p className="text-gray-700">{trans('website.chooseColor')}</p>
                                <ChevronRight size={17} className="ml-1 text-gray-700" />
                            </div>
                            <p className="mb-3 font-medium">{selectedColor.name}</p>
                            <div className="flex space-x-2">
                                {product.colors.map((color) => (
                                    <button
                                        key={color.id}
                                        className={`h-12 w-12 border-2 ${selectedColor.id === color.id ? 'border-black' : 'border-gray-200'}`}
                                        onClick={() => handleColorSelect(color)}
                                    >
                                        {color.image ? (
                                            <img src={color.image} alt={color.name} className="h-full w-full object-cover" />
                                        ) : (
                                            <div className="h-full w-full" style={{ backgroundColor: color.name.toLowerCase() }}></div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="mb-6 flex items-center space-x-2">
                            <div className="flex rounded-md border border-gray-300">
                                <button
                                    className="cursor-pointer border-r border-gray-300 px-3 py-2"
                                    onClick={() => handleQuantityChange(-1)}
                                    disabled={outOfStock}
                                >
                                    -
                                </button>
                                <input
                                    type="number"
                                    value={quantity}
                                    onChange={handleInputQuantityChange}
                                    className="no-spinner w-12 text-center outline-none"
                                    min={1}
                                    max={selectedColor.stock}
                                    disabled
                                />
                                <button
                                    className="cursor-pointer border-l border-gray-300 px-3 py-2"
                                    onClick={() => handleQuantityChange(1)}
                                    disabled={outOfStock || selectedColor.stock == quantity}
                                >
                                    +
                                </button>
                            </div>
                            {outOfStock && <p className="text-red-500">Out of stock</p>}

                            {/* <Button variant="outline-theme" className="">
                                <Heart size={18} />
                                <span>{trans('website.wishlist')}</span>
                            </Button> */}
                        </div>

                        <Button variant="theme" className="w-full py-5 capitalize" onClick={addToCart}>
                            {trans('website.addToCart')}
                        </Button>

                        <div className="mt-6 grid grid-cols-2 gap-4 border-t pt-4 text-sm">
                            <div>
                                <p className="text-gray-500">{trans('website.sku')}</p>
                                <p>{selectedColor.sku}</p>
                            </div>
                            <div>
                                <p className="text-gray-500">{trans('website.category')}</p>
                                <p>{product.categories.join(', ')}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer showPlanTrip={false} />
        </>
    );
}
