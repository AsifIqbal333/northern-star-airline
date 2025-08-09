import { Order } from '@/types/order';

export const usePromotion = (order: Order) => {
    const coupon = order.promotions?.find((c) => c.promotion.type === 'coupon')?.promotion;
    const offer = order.promotions?.find((c) => c.promotion.type !== 'coupon')?.promotion;

    return {
        coupon,
        offer,
    };
};
