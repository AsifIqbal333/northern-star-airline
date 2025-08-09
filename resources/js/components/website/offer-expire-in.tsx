import { cn } from '@/lib/utils';
import { TimeLeft } from '@/types';
import { Promotion } from '@/types/website';
import { trans } from 'laravel-translator';

export default function OfferExpiresIn({
    offer,
    offerExpiresIn,
    className,
}: {
    offer: Promotion | null;
    offerExpiresIn: TimeLeft;
    className?: string;
}) {
    return (
        <div className={cn('mb-6', className)}>
            <p className="mb-2 text-gray-700">
                <span className="font-medium">
                    {offer?.name} {offer?.formatted_discount}
                </span>{' '}
                ({trans('website.offerExpiresIn')}):
            </p>
            <div className="flex space-x-4">
                <div className="text-center">
                    <div className="rounded-md bg-gray-100 px-3 py-2 text-xl font-bold">{String(offerExpiresIn.days).padStart(2, '0')}</div>
                    <div className="mt-1 text-xs text-gray-500">{trans('website.days')}</div>
                </div>
                <div className="text-center">
                    <div className="rounded-md bg-gray-100 px-3 py-2 text-xl font-bold">{String(offerExpiresIn.hours).padStart(2, '0')}</div>
                    <div className="mt-1 text-xs text-gray-500">{trans('website.hours')}</div>
                </div>
                <div className="text-center">
                    <div className="rounded-md bg-gray-100 px-3 py-2 text-xl font-bold">{String(offerExpiresIn.minutes).padStart(2, '0')}</div>
                    <div className="mt-1 text-xs text-gray-500">{trans('website.minutes')}</div>
                </div>
                <div className="text-center">
                    <div className="rounded-md bg-gray-100 px-3 py-2 text-xl font-bold">{String(offerExpiresIn.seconds).padStart(2, '0')}</div>
                    <div className="mt-1 text-xs text-gray-500">{trans('website.seconds')}</div>
                </div>
            </div>
        </div>
    );
}
