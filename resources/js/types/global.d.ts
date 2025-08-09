import type { route as routeFn } from 'ziggy-js';

declare global {
    const route: typeof routeFn;
}

export interface FeatureItem {
    title: string;
    description: string;
    image: string;
}

export interface Flight {
    id: string;
    departure: string;
    departureCity: string;
    departureTime: string;
    arrival: string;
    arrivalCity: string;
    arrivalTime: string;
    stops: number;
    duration: string;
    price: number;
    currency: string;
    isRecommended: boolean;
    departureDate: Date;
    class: string;
    detailedDuration: string;
    departureAirport: string;
    arrivalAirport: string;
    departureTerminalTime: string;
    arrivalTerminalTime: string;
    bagAllowance: string;
    hasSeatSelection: boolean;
    hasMealService: boolean;
    hasFullRefund: boolean;
    hasWifi: boolean;
}

export interface Car {
    id: string;
    name: string;
    image: string;
    pickupLocation: string;
    pickUpPoint: string;
    pickUpDate: string;
    dropOffLocation: string;
    dropOffPoint: string;
    dropOffDate: string;
    seats: number;
    bagAllowed: number;
    price: number;
    currency: string;
    class: string;
    duration: string;
    hasFullRefund: boolean;
    hasWifi: boolean;
    hasTaxes: boolean;
    isRecommended: boolean;
}

export interface Review {
    id: number;
    name: string;
    image: string;
    rating: number;
    review: string;
    date: string;
}

export interface Hotel {
    id: string;
    name: string;
    city: string;
    country: string;
    address: string;
    images: string[];
    price: number;
    currency: string;
    class: string;
    rating: number;
    description: string;
    isRecommended: boolean;
    nearestLandmark: string;
    reviews: Review[] | [];
    isRecommended: boolean;
    isAvailable: boolean;
    amenities: {
        freeSiteParking: boolean;
        beds: number;
        roomService: boolean;
        fullRefund: boolean;
        wifiAvailable: boolean;
        airConditioning: boolean;
    };
}

export interface Product {
    id: string;
    title: string;
    image: string;
    images: string[];
    price: number;
    currency: string;
    description: string;
    sku: string;
    stock: number;
    categories: string[];
    tags: string[];
    colors: string[];
    sizes: string[];
    weight: number;
    weightUnit: string;
    dimensions: string;
    status: ProductStatus;
}
export type ProductStatus = 'active' | 'confirmed' | 'pending';
export type CartStep = 'cart' | 'checkout' | 'complete';
export type ShippingMethod = {
    value: string;
    label: string;
    cost: number;
};

export interface CartProduct {
    id: string;
    name: string;
    color: string;
    price: number;
    quantity: number;
    image: string;
}

export interface Notification {
    id: string;
    name: string;
    action: string;
    date: string;
    time: string;
    avatarSrc?: string;
}

export type BookingStatus = 'Confirmed' | 'Pending' | 'Awaiting payment' | 'Cancelled';

export interface Booking {
    id: string;
    service: string;
    date: string;
    amount: string;
    status: BookingStatus;
}

export type TransactionStatus = 'pending' | 'paid' | 'failed' | 'refunded';

export interface Transaction {
    id: string;
    service: string;
    date: string;
    amount: string;
    status: TransactionStatus;
}

export interface Promotion {
    id: string;
    name: string;
    type: string;
    startDate: string;
    endDate: string;
    discountAmount: string;
    status: string;
}

export interface UploadDocument {
    id: string;
    title: string;
    description: string;
}

export interface Communication {
    id: string;
    title: string;
    description: string;
}

export interface InvestmentOpportunity {
    id: string;
    title: string;
    description: string;
    images: string[];
}

export interface TopStory {
    id: string;
    story: string;
}

export interface CorporateGathering {
    id: string;
    title: string;
    description: string;
    images: string[];
    date: string;
    user: {
        id: string;
        name: string;
        avatar: string;
    };
}

export interface News {
    id: string;
    title: string;
    description: string;
    image: string;
}

export interface RefundRequest {
    id: string;
    reason: string;
    date: string;
    user: {
        id: string;
        name: string;
        avatar: string;
        rating: number;
    };
}

export interface FAQType {
    en: string;
    ti: string;
}
