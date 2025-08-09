import { AMOUNT } from '@/constants/promotion-types';
import { TimeLeft } from '@/types';
import { Promotion } from '@/types/website';
import { useCallback } from 'react';

export function formatToTwoDigits(value: number): string {
    return value.toFixed(2);
}

export const useDiscount = (offer: Promotion | null, offerExpiresIn: TimeLeft | null) => {
    const discountValue = useCallback(() => {
        if (offerExpiresIn && offer) {
            const value = formatToTwoDigits(offer.value);
            return offer.type === AMOUNT ? `$${value}` : `${value}%`;
        }
        return null;
    }, [offer, offerExpiresIn]);

    const discountPrice = useCallback(
        (price: number) => {
            if (!offer) return price.toFixed(2);

            if (offer.type === AMOUNT) {
                return (price - offer.value).toFixed(2);
            } else {
                return (price - (price * offer.value) / 100).toFixed(2);
            }
        },
        [offer],
    );

    return {
        discountValue,
        discountPrice,
    };
};
