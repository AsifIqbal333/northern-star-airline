import { OrderStatus, Translation, User } from '.';
import { Color, Promotion } from './database';

interface Product {
    id: number;
    slug: string;
    name: Translation;
    excerpt: Translation;
    description: Translation;
    measurement?: string;
    active: boolean;
}

interface OrderProduct {
    id: number;
    order_id: number;
    product_id: number;
    color_id: number;
    quantity: number;
    product: Product;
    color: Color;
    price: number;
}

interface OrderShipping {
    id: number;
    order_id: number;
    address: string;
    city: string;
    state: string;
    zip_code: string;
    country: string;
}

interface OrderBilling {
    id: number;
    order_id: number;
    address: string;
    city: string;
    state: string;
    zip_code: string;
    country: string;
}

interface OrderPromotion {
    id: number;
    order_id: number;
    promotion_id: number;
    created_at: string;
    updated_at: string;
    promotion: Promotion;
}

export interface OrderLog {
    id: number;
    order_id: number;
    status: OrderStatus;
    description: string | null;
    created_at: string;
    updated_at: string;
}

interface Order {
    id: number;
    uuid: string;
    user_id: number;
    number: string;
    tracking_number: string;
    total_price: number;
    status: OrderStatus;
    payment_method: string;
    payment_identifier?: string;
    shipping_method: string;
    created_at: string;
    updated_at: string;
    user: User;
    logs: OrderLog[];
    products: OrderProduct[];
    shipping: OrderShipping;
    billing?: OrderBilling;
    promotions: OrderPromotion[];
}
