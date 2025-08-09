import { DefaultLanguages, TimeLeft, Translation } from '@/types';
import { Promotion } from '@/types/database';
import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function isOdd(number: number) {
    return number % 2 == 0;
}

export function userRoles() {
    return [
        {
            label: 'Admin',
            value: 'admin',
        },
        {
            label: 'VENDOR',
            value: 'vendor',
        },
        {
            label: 'CORPORATE',
            value: 'corporate',
        },
        {
            label: 'WAKAMILE',
            value: 'wakamile',
        },
        {
            label: 'USER',
            value: 'user',
        },
    ];
}

export function generateTimeSlots() {
    const times = [];
    for (let hour = 0; hour < 24; hour++) {
        for (let min = 0; min < 60; min += 30) {
            const date = new Date();
            date.setHours(hour);
            date.setMinutes(min);
            const formatted = date.toLocaleTimeString([], {
                hour: '2-digit',
                minute: '2-digit',
                hour12: true,
            });
            times.push(formatted);
        }
    }
    return times;
}

/**
 * Safely access nested form errors using dot notation
 * @param errors - The errors object from useForm hook
 * @param field - The field name (e.g., 'question', 'type', 'answer')
 * @param lang - The language code
 * @returns The error message or undefined
 */
export const getFieldError = <T extends Record<string, string | undefined>>(errors: T, field: string, lang: string): string | undefined => {
    return errors[`${field}.${lang}` as keyof T];
};

/**
 * Get translation field error for common 'en' | 'ti' languages
 */
export const getTranslationError = <T extends Record<string, string | undefined>>(
    errors: T,
    field: string,
    lang: DefaultLanguages,
): string | undefined => {
    return getFieldError(errors, field, lang);
};

export function getLaguageName(langCode: DefaultLanguages) {
    return langCode === 'en' ? 'English' : 'Tigrinya';
}

export function isPast(date: Date) {
    return date < new Date();
}

export function formatToTwoDigits(value: number | string): string {
    const num = typeof value === 'string' ? parseFloat(value) : value;

    if (Number.isNaN(num)) {
        throw new Error('Invalid number input');
    }

    return Number.isInteger(num) ? num.toString() : num.toFixed(2);
}

export function getTimeLeft(dateString: string): TimeLeft | null {
    const now = new Date();
    const futureDate = new Date(dateString);

    const totalMs = futureDate.getTime() - now.getTime();

    if (totalMs <= 0) {
        return null;
    }

    let totalSeconds = Math.floor(totalMs / 1000);

    const days = Math.floor(totalSeconds / (24 * 3600));
    totalSeconds %= 24 * 3600;

    const hours = Math.floor(totalSeconds / 3600);
    totalSeconds %= 3600;

    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return { days, hours, minutes, seconds };
}

export const getTranslatedText = (translations: Translation, locale: 'en' | 'ti'): string => {
    return translations[locale];
};

export function formattedPromotion(promotion: Promotion, locale: 'en' | 'ti') {
    if (promotion.type === 'amount') {
        return `${promotion.name[locale]} ${formattedPromotionDiscount(promotion)}`;
    }

    return `${promotion.name[locale]} ${formattedPromotionDiscount(promotion)}`;
}

export function formattedPromotionDiscount(promotion: Promotion) {
    if (promotion.type === 'amount') {
        return `($${promotion.value} off)`;
    }

    return `(${promotion.value}% off)`;
}

export const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    }).format(amount);
};

export function formatToShortNumber(value: string | number): string {
    // Remove dollar sign and commas, then convert to number
    const num = typeof value === 'string' ? parseFloat(value.replace(/[^0-9.]/g, '')) : value;

    if (isNaN(num)) return '0';

    if (num >= 1_000_000) {
        return (num / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
    } else if (num >= 1_000) {
        return (num / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
    }

    return num.toString();
}

/**
 * Formats a date string into various human-readable formats.
 *
 * @param dateString - The ISO date string to format.
 * @param formatType - Optional. Can be:
 *    - "long"  => "Friday, 23 Jan 2025"
 *    - "short" => "Sat, Feb 19, 2025"
 *    - undefined => Default: "January 23, 2025, 02:30 PM"
 * @returns A formatted date string.
 */
export const formatDate = (dateString: string | Date, formatType?: 'long' | 'short'): string => {
    const date = new Date(dateString);

    if (isNaN(date.getTime())) {
        return '';
    }

    switch (formatType) {
        case 'long': {
            const weekday = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(date);
            const day = new Intl.DateTimeFormat('en-US', { day: '2-digit' }).format(date);
            const month = new Intl.DateTimeFormat('en-US', { month: 'short' }).format(date);
            const year = date.getFullYear();
            return `${weekday}, ${day} ${month} ${year}`;
        }
        case 'short': {
            return new Intl.DateTimeFormat('en-US', {
                weekday: 'short',
                month: 'short',
                day: '2-digit',
                year: 'numeric',
            }).format(date);
        }
        default: {
            // Original default format
            return date.toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit',
            });
        }
    }
};

export const getDaysDifference = (date1: string | Date, date2: string | Date): number => {
    const d1 = typeof date1 === 'string' ? new Date(date1) : date1;
    const d2 = typeof date2 === 'string' ? new Date(date2) : date2;

    // Clear time portion for accurate full day difference
    d1.setHours(0, 0, 0, 0);
    d2.setHours(0, 0, 0, 0);

    const diffTime = Math.abs(d2.getTime() - d1.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    return diffDays;
};

export const formatDateTime = (date: Date): string => {
    const pad = (n: number) => n.toString().padStart(2, '0');

    const year = date.getFullYear();
    const month = pad(date.getMonth() + 1); // Months are 0-based
    const day = pad(date.getDate());
    const hours = pad(date.getHours());
    const minutes = pad(date.getMinutes());

    return `${year}-${month}-${day} ${hours}:${minutes}`;
};

export const calculateShipping = (shippingMethod: string): number => {
    // This could be dynamic based on shipping method
    return shippingMethod === 'express' ? 15 : 0;
};

export const calculateDiscount = (coupon: Promotion, subtotal: number): number => {
    if (coupon.type === 'fixed') {
        return coupon.value;
    }

    return subtotal * (coupon.value / 100);
};
