import { Button } from '@/components/ui/button';
import { Product } from '@/types/website';
import { Link } from '@inertiajs/react';
import { trans } from 'laravel-translator';

export default function ProductCard({ product }: { product: Product; className?: string }) {
    return (
        <Link href={route('products.show', product.slug)} className="bg-theme-blue flex h-full flex-col gap-4 overflow-hidden rounded p-4">
            <div className="h-48 rounded bg-white p-4 md:h-full">
                <img src={product.thumbnail} alt={product.name} className="h-full w-full object-contain" />
            </div>
            <div className="flex flex-grow flex-col justify-between text-white">
                <div className="flex items-center justify-between">
                    <h3 className="mb-2 w-[80%] text-sm font-medium">{product.name}</h3>
                    <span className="text-theme font-bold">${product.price}</span>
                </div>
                <Button variant="theme" className="px-4 py-2">
                    {trans('website.addToCart')}
                </Button>
            </div>
        </Link>
    );
}
