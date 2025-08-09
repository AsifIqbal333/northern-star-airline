import { PromotionType } from '@/types';
import { Car as CarData } from '@/types/database';

export interface PlaceSection {
    id: number;
    heading: string;
    content: string;
    image: string | null;
}

export interface VisitTigariPlace {
    id: number;
    slug: string;
    type: string;
    title: string;
    excerpt: string;
    description: string;
    status: PlaceStatus;
    thumbnail_image: string;
    banner_image: string;
    feature_images: string[];
    sections: PlaceSection[];
}

export interface ProductColor {
    id: number;
    name: string;
    price: number;
    sku: string;
    stock: number;
    image: string | null;
}

export interface Product {
    id: number;
    slug: string;
    name: string;
    excerpt: string;
    description: string;
    measurement: string;
    price: number;
    stock: number;
    thumbnail: string;
    images: string[];
    categories: string[];
    active: boolean;
    reviewCount: number;
    rating: number;
    isNew: boolean;
    colors: ProductColor[];
}

export interface Promotion {
    id: number;
    name: string;
    description: string;
    value: number;
    formatted_discount: string;
    start_date: string;
    end_date: string;
    type: PromotionType;
}

export interface CartProduct {
    id: number;
    product: string;
    thumbnail: string;
    quantity: number;
    color: {
        id: number;
        name: string;
        price: number;
        stock: number;
    };
}

export interface Car extends CarData {
    name: string;
    description: string;
}

export interface Airport {
    id: number;
    reference_id: string;
    name: string;
    iata_code: string;
    icao_code: string;
    latitude: string;
    longitude: string;
    geoname_id: string;
    phone_number: string;
    country_iso2: string;
    country_name: string;
    city_iata_code: string;
}
