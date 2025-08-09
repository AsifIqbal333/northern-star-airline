import { GiftCardSVG } from '@/components/svgs';
import { Button } from '@/components/ui/button';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import Footer from '@/components/website/footer';
import Heading from '@/components/website/heading';
import HeroSection from '@/components/website/hero-section';
import ProductCard from '@/components/website/product-card';
import Section from '@/components/website/section';
import { cn } from '@/lib/utils';
import { SharedData } from '@/types';
import { Product } from '@/types/website';
import { Head, Link, usePage } from '@inertiajs/react';
import { trans } from 'laravel-translator';
import { Info } from 'lucide-react';

interface PageProps extends SharedData {
    products: Product[];
}

export default function ShopTigari() {
    const { products } = usePage<PageProps>().props;

    return (
        <>
            <Head title={trans('website.shopTigariTitle')} />

            <HeroSection
                title={trans('website.shopTigariBannerTitle')}
                subtitle={trans('website.shopTigariBannerSubTitle')}
                buttonLabel={trans('website.shopTigariBannerBtnText')}
                elementId="shop-tigrai"
                backgroundImage="/images/banners/c89d0d3b49427cafea4bc7b6b5930404.png"
            />

            <main className="px-3 lg:px-0">
                <div className="mx-auto flex max-w-7xl items-center justify-center">
                    <Section id="shop-tigrai">
                        <Heading heading={trans('website.shopTigariHeading')} description={trans('website.shopTigariDescription')} />

                        <Products products={products} type="tigrai" className="mt-10" />
                    </Section>
                </div>

                <div className="mx-auto flex max-w-7xl items-center justify-center">
                    <Section>
                        <Heading heading={trans('website.topPicks')} isCenter={false} />

                        <Products products={products} type="top-picks" className="mt-10" />
                    </Section>
                </div>

                <div className="mx-auto flex max-w-7xl items-center justify-center">
                    <Section>
                        <Heading
                            heading={trans('website.shopExclusiveAirlineBrandedMerchandise')}
                            description={trans('website.shopExclusiveAirlineBrandedMerchandiseDescription')}
                        />

                        <Products products={products} type="exclusive" className="mt-10" />
                    </Section>
                </div>

                <Section className="bg-theme-blue border-b text-center">
                    <div className="mx-auto flex max-w-2xl flex-col items-center justify-center gap-5 p-5">
                        <h3 className="text-lg font-semibold text-white capitalize md:text-xl xl:text-2xl 2xl:text-3xl">
                            {trans('website.buildCustomizedTravel')}
                        </h3>
                        <Button variant="theme" className="capitalize">
                            {trans('website.buildCustomizedTravelBtn')}
                        </Button>
                    </div>
                </Section>

                <div className="mx-auto mt-10 flex max-w-7xl items-center justify-center">
                    <Section>
                        <Heading
                            heading={trans('website.perfectGiftCardsForAnyOccasion')}
                            description={trans('website.perfectGiftCardsForAnyOccasionDescription')}
                        />

                        <div className="bg-theme-blue relative !z-999 mt-5 max-w-full rounded-md border-b text-center">
                            {/* <GiftImage className="absolute top-[-70px] left-[-50px] z-10 hidden rotate-[-120deg] md:block" /> */}
                            <div className="flex flex-col items-center justify-center gap-5 p-10">
                                <h3 className="text-lg font-semibold text-white capitalize md:text-xl xl:text-2xl 2xl:text-3xl">
                                    {trans('website.northernStarAirlinesGiftCard')}
                                </h3>
                                <p className="px-16 text-sm font-normal text-white">{trans('website.northernStarAirlinesGiftCardDescription')}</p>
                                <Button variant="theme" className="capitalize">
                                    {trans('website.purchaseAGiftCard')}
                                </Button>
                            </div>
                            {/* <GiftImage className="absolute top-[110px] -right-10 z-10 h-40 md:top-[10px] md:-right-15 md:h-60" /> */}
                        </div>
                    </Section>
                </div>

                <GiftsCard />

                <Footer showPlanTrip={true} />
            </main>
        </>
    );
}

function Products({ products, type, className }: { products: Product[]; type: string; className?: string }) {
    return (
        <Carousel
            opts={{
                align: 'center',
            }}
            className={cn('w-full', className)}
        >
            <CarouselContent>
                {products.map((product, index) => (
                    <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                        <ProductCard key={index} product={product} />
                    </CarouselItem>
                ))}
            </CarouselContent>
            <div className="mt-5 flex items-center justify-between">
                <Link href={route('products.index', { type })}>
                    <Button variant="theme" className="px-10">
                        {trans('website.viewAll')}
                    </Button>
                </Link>

                <div className="mt-5 flex items-center gap-2">
                    <CarouselPrevious className="border-theme text-theme static disabled:opacity-50" />
                    <CarouselNext className="border-theme text-theme static disabled:opacity-50" />
                </div>
            </div>
        </Carousel>
    );
}

// function GiftImage({ className }: { className?: string }) {
//     return (
//         <div className={cn('h-48 rounded p-4', className)}>
//             <img src="/images/91d32ba30a9d9d5ac298580acebcf393.png" alt="Gift Image" className="h-full w-full object-contain" />
//         </div>
//     );
// }

function GiftsCard({ className }: { className?: string }) {
    const gifts = [
        {
            heading: trans('website.giftCard1Title'),
            description: trans('website.giftCard1Description'),
        },
        {
            heading: trans('website.giftCard2Title'),
            description: trans('website.giftCard2Description'),
        },
        {
            heading: trans('website.giftCard3Title'),
            description: trans('website.giftCard3Description'),
        },
        {
            heading: trans('website.giftCard4Title'),
            description: trans('website.giftCard4Description'),
        },
        {
            heading: trans('website.giftCard5Title'),
            description: trans('website.giftCard5Description'),
        },
        {
            heading: trans('website.giftCard6Title'),
            description: trans('website.giftCard6Description'),
        },
    ];

    return (
        <div className={cn('mx-auto flex max-w-7xl items-center justify-center', className)}>
            <Section>
                <div className="flex flex-col items-center justify-between gap-5 sm:flex-row">
                    <Heading
                        heading={trans('website.sodaGiftCardThemesTitle')}
                        description={trans('website.sodaGiftCardThemesDescription')}
                        isCenter={false}
                    />

                    <Button variant="theme" className="capitalize">
                        {trans('website.sodaGiftCardThemesBtn')}
                    </Button>
                </div>
                <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3">
                    {gifts.map((gift, index) => (
                        <GiftCard key={index} heading={gift.heading} description={gift.description} />
                    ))}
                </div>

                <div className="mt-5 flex items-center gap-3 rounded bg-gray-100 p-2.5">
                    <Info size={18} className="text-theme" />
                    <span className="text-sm font-normal">
                        {trans('website.frequentlyAskedQuestionsGiftCard')}
                        <Link href={route('support')} className="text-theme">
                            {trans('website.frequentlyAskedQuestionsGiftCardLink')}
                        </Link>{' '}
                        {trans('website.frequentlyAskedQuestionsGiftCardPage')}
                    </span>
                </div>
            </Section>
        </div>
    );
}

function GiftCard({ heading, description }: { heading: string; description: string }) {
    return (
        <div className="border-theme flex h-full flex-col items-center gap-3 overflow-hidden rounded border p-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100">
                <GiftCardSVG width={20} height={20} />
            </div>
            <h3 className="text-lg font-semibold capitalize lg:text-xl">{heading}</h3>
            <p className="text-center text-sm font-normal">{description}</p>
        </div>
    );
}
