import { Link } from '@inertiajs/react';
import { trans } from 'laravel-translator';
import { ChevronRight } from 'lucide-react';
import { BgGradientFull } from '../bg-gradient';
import Heading from './heading';

interface CategoryFeatureListProps {
    heading: string;
    description: string;
    items: {
        title: string;
        description: string;
        image: string;
        link: string;
    }[];
}

export default function CategoryFeatureList({ heading, description, items }: CategoryFeatureListProps) {
    return (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <Heading heading={heading} description={description} isCenter={false} />
            <div className="flex flex-col gap-5">
                {items.map((item) => (
                    <div className="grid grid-cols-2 gap-5" key={item.title}>
                        <div
                            className={`relative h-40 rounded bg-cover bg-center md:h-52`}
                            style={{
                                backgroundImage: `url(/images/${item.image})`,
                            }}
                        >
                            <BgGradientFull />
                        </div>
                        <div className="">
                            <h3 className="pb-2 text-base font-semibold text-gray-800 capitalize md:text-lg">{item.title}</h3>
                            <p className="text-theme-gray pb-2 text-sm font-normal md:text-base">{item.description}</p>
                            <Link href={item.link} className="text-theme flex items-center gap-1">
                                <span>{trans('website.learnMore')}</span>
                                <ChevronRight size={18} />
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
