import { CarClassType, CarStatus, Translation, User } from '@/types';
import { Car as CarData } from '@/types/website';
import { TransactionStatus } from './global';

export type User = User & {
    role: {
        id: number;
        name: string;
    };
};

export interface FAQS {
    type: string;
    faqs: {
        id: number;
        question: string;
        answer: string;
    }[];
}

export interface FAQ {
    id: string;
    type: string;
    question: string;
    answer: string;
}

export type PlaceStatus = 'draft' | 'published';
export interface PlaceSection {
    id: number;
    heading: Translation;
    content: Translation;
    image: string | null;
}

export interface Place {
    id: number;
    slug: string;
    type: string;
    // type: Translation;
    title: Translation;
    excerpt: Translation;
    description: Translation;
    status: PlaceStatus;
    thumbnail_image: string;
    banner_image: string;
    feature_images: string[];
    sections: PlaceSection[];
}

export interface ProductCategory {
    id: number;
    name: Translation;
    active: boolean;
}

export interface Promotion {
    id: number;
    type: string;
    name: Translation;
    description: Translation;
    start_date: Date | null;
    end_date: Date | null;
    value: number;
    active: boolean;
    formatted_discount: string;
    formatted_coupon: string;
}
export interface ProductCategory {
    id: number;
    name: Translation;
    active: boolean;
    products: Product[];
}
export interface ProductCategory {
    id: number;
    category_id: number;
    name: Translation;
}

export type Color = {
    id: number | null;
    name: Translation;
    price: string;
    sku: string;
    stock: number;
    image?: File | null;
    imageUrl: string | null;
};

export interface Product {
    id: number;
    slug: string;
    name: Translation;
    excerpt: Translation;
    description: Translation;
    measurement: string;
    stock: number;
    thumbnail: string;
    images: string[];
    categories: ProductCategory[];
    colors: Color[];
    active: boolean;
}

export interface ProductColor {
    id: number;
    name: string;
    price: number;
    sku: string;
    stock: number;
    image: string | null;
}

export interface Article {
    id: number;
    slug: string;
    type: string;
    title: Translation;
    excerpt: Translation;
    description: Translation;
    status: boolean;
    roi: number | null;
    thumbnail: string;
    featureImages: string[];
    sections: ArticleSection[];
}

export interface ArticleSection {
    id: number;
    heading: Translation;
    content: Translation;
    image: string | null;
}

export interface Document {
    id: number;
    slug: string;
    type: string;
    title: Translation;
    description: Translation;
    status: boolean;
    file: string;
}

export interface CorporateArticle {
    id: number;
    slug: string;
    type: string;
    title: string;
    excerpt: string;
    description: string;
    status: boolean;
    roi: number | null;
    thumbnail: string;
    featureImages: string[];
    sections: CorporateArticleSection[];
}

export interface CorporateArticleSection {
    id: number;
    heading: string;
    content: string;
    image: string | null;
}

export interface CorporateDocument {
    id: number;
    slug: string;
    type: string;
    title: string;
    description: string;
    status: boolean;
    file: string;
}

export interface Car {
    id: number;
    uuid: string;
    name: Translation;
    description: Translation;
    number_of_seats: number;
    number_of_bags: number;
    class_type: CarClassType;
    ac: boolean;
    recommended: boolean;
    hourly_rate: number;
    status: CarStatus;
    active: boolean;
    created_at: string;
    thumbnail: string | null;
    images: string[];
}

export interface RentalRequest {
    id: number;
    uuid: string;
    full_name: string;
    email: string;
    phone: string;
    identity_number: string;
    driving_license: string;
    driving_license_expiry: string;
    address?: string | null;
    pick_up: string;
    drop_off: string;
    pick_up_time: string;
    drop_off_time: string;
    rental_purpose: string;
    need_driver: boolean;
    driver_language?: string | null;
    identity_image: string;
    driving_license_image: string;
    avatar: string;
    feul_return_policy: string;
    feul_cost_responsible: string;
    extra_charges: boolean;
    info_correct: boolean;
    status: string;
    created_at: string;
    car: CarData;
}

export interface Rental {
    id: number;
    uuid: string;
    start_date: string;
    end_date: string;
    pick_up: string;
    drop_off: string;
    hourly_rate: number;
    total_hours: number;
    base_amount: number;
    delay_charges: number;
    damage_charges: number;
    total_amount: number;
    payment_status: string;
    stripe_payment_intent_id: string;
    stripe_payment_link: string;
    status: string;
    actual_return_date: string;
    damage_notes: string;
    damage_images: string[];
    created_at: string;
    car: CarData;
    user: User;
    rentalRequest: RentalRequest;
}

export interface Transaction {
    id: number;
    uuid: string;
    method: string;
    identifier: string;
    amount: number;
    status: TransactionStatus;
    created_at: string;
    paymentable?: unknown;
    user?: User;
    type?: string;
}
