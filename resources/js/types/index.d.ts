import { AMOUNT, COUPON, PERCENTAGE } from '@/constants/promotion-types';
import { LucideIcon } from 'lucide-react';
import type { Config } from 'ziggy-js';

export interface Auth {
    user: User;
}

export interface BreadcrumbItem {
    title: string;
    href: string;
}

export interface NavGroup {
    title: string;
    items: NavItem[];
}

export interface NavItem {
    title: string;
    href: string;
    icon?: LucideIcon | JSX.Element | null;
    isActive?: boolean;
}

export interface SharedData {
    name: string;
    quote: { message: string; author: string };
    auth: Auth;
    ziggy: Config & { location: string };
    sidebarOpen: boolean;
    [key: string]: unknown;
}

export interface User {
    id: number;
    role_id: number;
    role?: string;
    name: string;
    email: string;
    phone: string | null;
    avatar?: string;
    email_verified_at: string | null;
    created_at: string;
    updated_at: string;
    [key: string]: unknown; // This allows for additional properties...
}

export type DefaultLanguages = 'en' | 'ti';
export type UserStatus = 'active' | 'blocked';

export interface SuuportPage extends SharedData {
    faqs: FAQS[];
}

export type Translation = {
    en: string;
    ti: string;
};

export type SelectOption<T = unknown> = {
    value: T;
    label: string;
};

export type TimeLeft = {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
};
export type PromotionType = PERCENTAGE | AMOUNT | COUPON;
export type OrderStatus = 'pending' | 'processing' | 'dispatched' | 'shipped' | 'delivered' | 'completed' | 'cancelled';
export type CarClassType =
    | 'economy'
    | 'compact'
    | 'midsize'
    | 'fullsize'
    | 'luxury'
    | 'suv'
    | 'crossover'
    | 'van'
    | 'sports'
    | 'convertible'
    | 'pickup'
    | 'electric'
    | 'hybrid';
export type CarStatus = 'available' | 'unavailable' | 'maintenance' | 'rented';

type EnumOption = {
    key: string;
    value: string;
};
