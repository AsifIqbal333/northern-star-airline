import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import Footer from '@/components/website/footer';
import HeroSection from '@/components/website/hero-section';
import ProductCard from '@/components/website/product-card';
import Section from '@/components/website/section';
import { useFilteredSearch } from '@/hooks/use-filtered-filter';
import { SharedData } from '@/types';
import { Product } from '@/types/website';
import { Head, usePage } from '@inertiajs/react';
import { trans } from 'laravel-translator';
import { useState } from 'react';

interface PageProps extends SharedData {
    products: Product[];
    categories: string[];
}

export default function ShopTigariProducts() {
    const { products, categories } = usePage<PageProps>().props;

    const [search, setSearch] = useState('');
    const [category, setCategory] = useState<string | undefined>('');

    // Filter data based on the search query
    const filteredData = useFilteredSearch(products, search, category);

    return (
        <>
            <Head title={trans('website.shopTigariTitle')} />

            <HeroSection
                title={trans('website.shopTigariBannerTitle')}
                subtitle={trans('website.shopTigariBannerSubTitle')}
                buttonLabel={trans('website.shopTigariBannerBtnText')}
                backgroundImage="/images/banners/c89d0d3b49427cafea4bc7b6b5930404.png"
            />

            <main className="px-3 lg:px-0">
                <div className="mx-auto flex max-w-7xl items-center justify-center">
                    <Section className="w-full">
                        <div className="flex items-center justify-between gap-5">
                            <Input
                                type="search"
                                placeholder={trans('website.search')}
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="my-3 w-full"
                            />
                            <Select defaultValue={category} onValueChange={(val) => setCategory(val === '__none__' ? undefined : val)}>
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder={trans('website.selectCategory')} />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectGroup>
                                        <SelectLabel>{trans('website.categories')}</SelectLabel>
                                        <SelectItem value="__none__">{trans('website.none')}</SelectItem>
                                        {categories.map((category) => (
                                            <SelectItem key={category} value={category}>
                                                {category}
                                            </SelectItem>
                                        ))}
                                    </SelectGroup>
                                </SelectContent>
                            </Select>
                        </div>

                        {/* showing products */}
                        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
                            {filteredData.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                            {filteredData.length == 0 && <p className="text-base">No product found</p>}
                        </div>
                    </Section>
                </div>

                <Footer showPlanTrip={true} />
            </main>
        </>
    );
}
