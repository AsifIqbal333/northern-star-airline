import { cn } from '@/lib/utils';
import { FeatureItem } from '@/types/global';
import { BgGradientFull } from '../bg-gradient';

export default function FeatureCard({
    item,
    imagePosition,
    imageClassName,
}: {
    item: FeatureItem;
    imagePosition: 'left' | 'right';
    imageClassName?: string;
}) {
    return (
        <div className="flex flex-col gap-5 md:flex-row">
            {imagePosition === 'left' && <FeatureCardImage image={item.image} imageClassName={imageClassName} />}
            <div className="border-theme h-full flex-1 border-l-2 pl-3">
                <h3 className="z-999 mb-2 text-base font-medium capitalize md:text-lg">{item.title}</h3>
                <p className="text-theme-gray text-base font-normal">{item.description}</p>
            </div>
            {imagePosition === 'right' && <FeatureCardImage image={item.image} imageClassName={imageClassName} />}
        </div>
    );
}

function FeatureCardImage({ image, imageClassName }: { image: string; imageClassName?: string }) {
    return (
        <div
            className={cn('relative h-40 w-full rounded bg-cover bg-center md:w-48', imageClassName)}
            style={{
                backgroundImage: `url(/images/${image})`,
            }}
        >
            <BgGradientFull />
        </div>
    );
}
