import {
    Booking,
    Communication,
    CorporateGathering,
    InvestmentOpportunity,
    News,
    Notification,
    ProductStatus,
    Promotion,
    RefundRequest,
    Transaction,
    UploadDocument,
} from '@/types/global';
import { trans } from 'laravel-translator';

export const flightTripTypes = [
    {
        label: trans('website.flightRoundTrip'),
        value: 'roundTrip',
    },
    {
        label: trans('website.flightOneWay'),
        value: 'oneWay',
    },
    {
        label: trans('website.flightMultiCity'),
        value: 'multiCity',
    },
];
export const userRoles = [
    {
        label: 'Admin',
        value: 1,
    },
    {
        label: 'Vendor',
        value: 2,
    },
    {
        label: 'Corporate',
        value: 3,
    },
    {
        label: 'Wakamile',
        value: 4,
    },
    {
        label: 'User',
        value: 5,
    },
];

export const legacies = [
    {
        title: trans('website.axumiteEmpire'),
        image: '31bbac229e646b892a669b36f14277e5.png',
        description: trans('website.axumiteEmpireDescription'),
        link: 'homepage',
    },
    {
        title: trans('website.ezanaInscriptions'),
        image: 'bf9c5426e68211022cafb7814db934e1.png',
        description: trans('website.ezanaInscriptionsDescription'),
        link: 'homepage',
    },
    {
        title: trans('website.culturalMilestones'),
        image: '8fa422b0d5700d0acd462fdac2325f6d.png',
        description: trans('website.culturalMilestonesDescription'),
        link: 'homepage',
    },
];

export const landmarks = [
    {
        title: trans('website.obelisks'),
        description: trans('website.obelisksDescription'),
        image: '71b4bba1ad489445a7337cf8ab2ed8e0.png',
        link: 'homepage',
    },
    {
        title: trans('website.rockHewnChurches'),
        description: trans('website.rockHewnChurchesDescription'),
        image: '318760bcab5477808abef02bbc27370e.png',
        link: 'homepage',
    },
    {
        title: trans('website.debreDamoMonastery'),
        description: trans('website.debreDamoMonasteryDescription'),
        image: '05f432e1a3c9d9e8dbd3402333de8464.png',
        link: 'homepage',
    },
];

export const faqTypes = [
    {
        en: 'Bookings',
        ti: 'ምዝገባ',
    },
    {
        en: 'Car Rentals',
        ti: 'መኪና ክራይ',
    },
    {
        en: 'Hotels',
        ti: 'ሆቴላት',
    },
];
export const faqs = [
    {
        id: 1,
        question: trans('website.faq1Question'),
        answer: trans('website.faq1Answer'),
    },
    {
        id: 2,
        question: trans('website.faq2Question'),
        answer: trans('website.faq2Answer'),
    },
    {
        id: 3,
        question: trans('website.faq3Question'),
        answer: trans('website.faq3Answer'),
    },
    {
        id: 4,
        question: trans('website.faq4Question'),
        answer: trans('website.faq4Answer'),
    },
    {
        id: 5,
        question: trans('website.faq5Question'),
        answer: trans('website.faq5Answer'),
    },
];

export const placeTypes = [
    {
        en: 'Tigrai Highlights',
        ti: 'ትግራይ ድምቀት',
    },
    {
        en: 'Ethiopia Highlights',
        ti: 'ኢትዮጵያ ድምቀት...',
    },
    {
        en: 'Neighboring Countries',
        ti: 'ጎረባብቲ ሃገራት',
    },
];

export const articleTypes = [
    {
        en: 'Investment Opportunities',
        ti: 'ዕድላት ወፍሪ',
        value: 'investment',
    },
    {
        en: 'Shareholder Communications',
        ti: 'ርክባት በዓል ዋና ኣክስዮን',
        value: 'shareholder-communication',
    },
    {
        en: 'News',
        ti: 'ዜና',
        value: 'news',
    },
    {
        en: 'Corporate Gatherings',
        ti: 'ናይ ትካላት ምትእኽኻባት',
        value: 'event',
    },
];

export const documentTypes = [
    {
        en: 'Top Stories',
        ti: 'ላዕለዎት ዛንታታት',
        value: 'top-stories',
    },
    {
        en: 'Governance Documents',
        ti: 'ሰነዳት ምሕደራ',
        value: 'governance',
    },
];
export const promotionsTypes = [
    {
        value: 'percentage',
        label: 'Percentage Off',
    },
    {
        value: 'amount',
        label: 'Fixed Amount Off',
    },
    {
        value: 'coupon',
        label: 'Coupon',
    },
];

export const shippingMethods = [
    {
        value: 'free',
        label: trans('website.freeShipping'),
        cost: 0,
    },
    {
        value: 'express',
        label: trans('website.expressShipping'),
        cost: 15,
    },
    {
        value: 'pickup',
        label: trans('website.pickUp'),
        cost: -21,
    },
];

export const currencyOptions = [
    { label: 'USD', value: 'USD' },
    { label: 'EUR', value: 'EUR' },
    { label: 'GBP', value: 'GBP' },
    { label: 'PKR', value: 'PKR' },
];

export const paymentMethods = [
    { label: trans('website.creditDebitCard'), value: 'credit-card' },
    { label: trans('website.payWithWakamiles'), value: 'wakamiles' },
    { label: trans('website.paypal'), value: 'paypal' },
];

export const flights = [
    {
        id: 'flight-123',
        departure: 'MQX',
        departureCity: 'Mekelle',
        departureTime: '06:55',
        arrival: 'AXU',
        arrivalCity: 'Axum',
        arrivalTime: '12:30',
        stops: 1,
        duration: '3 hours',
        price: 450,
        currency: 'USD',
        isRecommended: true,
        departureDate: new Date(),
        class: 'Economy',
        detailedDuration: '4h 45 min',
        departureAirport: 'Mekelle International Airport',
        arrivalAirport: 'Axum International Airport',
        departureTerminalTime: '05:45',
        arrivalTerminalTime: '09:00',
        bagAllowance: '30 kg',
        hasSeatSelection: true,
        hasMealService: true,
        hasFullRefund: true,
        hasWifi: true,
    },
    {
        id: 'flight-124',
        departure: 'MQX',
        departureCity: 'Mekelle',
        departureTime: '06:55',
        arrival: 'AXU',
        arrivalCity: 'Axum',
        arrivalTime: '12:30',
        stops: 1,
        duration: '3 hours',
        price: 450,
        currency: 'USD',
        isRecommended: true,
        departureDate: new Date(),
        class: 'Economy',
        detailedDuration: '4h 45 min',
        departureAirport: 'Mekelle International Airport',
        arrivalAirport: 'Axum International Airport',
        departureTerminalTime: '05:45',
        arrivalTerminalTime: '09:00',
        bagAllowance: '30 kg',
        hasSeatSelection: true,
        hasMealService: true,
        hasFullRefund: true,
        hasWifi: true,
    },
    {
        id: 'flight-125',
        departure: 'MQX',
        departureCity: 'Mekelle',
        departureTime: '06:55',
        arrival: 'AXU',
        arrivalCity: 'Axum',
        arrivalTime: '12:30',
        stops: 1,
        duration: '3 hours',
        price: 450,
        currency: 'USD',
        isRecommended: true,
        departureDate: new Date(),
        class: 'Economy',
        detailedDuration: '4h 45 min',
        departureAirport: 'Mekelle International Airport',
        arrivalAirport: 'Axum International Airport',
        departureTerminalTime: '05:45',
        arrivalTerminalTime: '09:00',
        bagAllowance: '30 kg',
        hasSeatSelection: true,
        hasMealService: true,
        hasFullRefund: true,
        hasWifi: true,
    },
    {
        id: 'flight-126',
        departure: 'MQX',
        departureCity: 'Mekelle',
        departureTime: '06:55',
        arrival: 'AXU',
        arrivalCity: 'Axum',
        arrivalTime: '12:30',
        stops: 1,
        duration: '3 hours',
        price: 450,
        currency: 'USD',
        isRecommended: true,
        departureDate: new Date(),
        class: 'Economy',
        detailedDuration: '4h 45 min',
        departureAirport: 'Mekelle International Airport',
        arrivalAirport: 'Axum International Airport',
        departureTerminalTime: '05:45',
        arrivalTerminalTime: '09:00',
        bagAllowance: '30 kg',
        hasSeatSelection: true,
        hasMealService: true,
        hasFullRefund: true,
        hasWifi: true,
    },
];

export const cars = [
    {
        id: 'car-123',
        name: 'Toyota Corolla',
        image: '/images/cars/64268d6bfa8839a6a52d5759621ab6d7.png',
        pickupLocation: 'Mekelle (JED)',
        pickUpPoint: 'Mekelle International Airport',
        pickUpDate: 'Jan 23, 2025',
        dropOffLocation: 'Axum (AXU)',
        dropOffDate: 'Jan 23, 2025',
        dropOffPoint: 'Axum International Airport',
        seats: 5,
        bagAllowed: 1,
        price: 450,
        currency: 'USD',
        class: 'AC',
        duration: '4h 45 min',
        hasFullRefund: true,
        hasWifi: true,
        hasTaxes: true,
        isRecommended: true,
    },
    {
        id: 'car-1234',
        name: 'Toyota Corolla',
        image: '/images/cars/405cbd18272aa9481f95256e7c500f4b.png',
        pickupLocation: 'Mekelle (JED)',
        pickUpPoint: 'Mekelle International Airport',
        pickUpDate: 'Jan 23, 2025',
        dropOffLocation: 'Axum (AXU)',
        dropOffPoint: 'Axum International Airport',
        dropOffDate: 'Jan 23, 2025',
        seats: 5,
        bagAllowed: 1,
        price: 450,
        currency: 'USD',
        class: 'AC',
        duration: '4h 45 min',
        hasFullRefund: true,
        hasWifi: true,
        hasTaxes: true,
        isRecommended: true,
    },
    {
        id: 'car-12345',
        name: 'Toyota Corolla',
        image: '/images/cars/9445d790fa2cace433504063660d14d8.png',
        pickupLocation: 'Mekelle (JED)',
        pickUpPoint: 'Mekelle International Airport',
        pickUpDate: 'Jan 23, 2025',
        dropOffLocation: 'Axum (AXU)',
        dropOffPoint: 'Axum International Airport',
        dropOffDate: 'Jan 23, 2025',
        seats: 5,
        bagAllowed: 1,
        price: 450,
        currency: 'USD',
        class: 'AC',
        duration: '4h 45 min',
        hasFullRefund: true,
        hasWifi: true,
        hasTaxes: true,
        isRecommended: true,
    },
    {
        id: 'car-123456',
        name: 'Toyota Corolla',
        image: '/images/cars/088965084519ccb81bd1a42402bac681.png',
        pickupLocation: 'Mekelle (JED)',
        pickUpPoint: 'Mekelle International Airport',
        pickUpDate: 'Jan 23, 2025',
        dropOffLocation: 'Axum (AXU)',
        dropOffPoint: 'Axum International Airport',
        dropOffDate: 'Jan 23, 2025',
        seats: 5,
        bagAllowed: 1,
        price: 450,
        currency: 'USD',
        class: 'AC',
        duration: '4h 45 min',
        hasFullRefund: true,
        hasWifi: true,
        hasTaxes: true,
        isRecommended: true,
    },
];

/**
 * Get all car class types as { key, value }[]
 */
export const carClassTypes = [
    'economy',
    'compact',
    'midsize',
    'fullsize',
    'luxury',
    'suv',
    'crossover',
    'van',
    'sports',
    'convertible',
    'pickup',
    'electric',
    'hybrid',
]
    .sort()
    .map((value) => ({
        key: value.toUpperCase(), // or use a proper formatter
        value,
    }));

export const carStatuses = ['available', 'unavailable', 'maintenance', 'rented'].map((value) => ({
    key: value.toUpperCase(),
    value,
}));

export const hotels = [
    {
        id: 'hotel-123',
        name: 'M Hotel Makkah by Millennum',
        city: 'Makkah',
        country: 'Saudi Arabia',
        address: 'Building, 2771 Ibrahim Al Khalil, St, Mecca, Saudi Arabia',
        class: '2 Star',
        price: 450,
        currency: 'USD',
        nearestLandmark: '2.57 Km from Masjid Al-Haram',
        rating: 4.5,
        isRecommended: true,
        amenities: {
            freeSiteParking: true,
            beds: 2,
            roomService: true,
            fullRefund: true,
            wifiAvailable: true,
            airConditioning: true,
        },
        isAvailable: true,
        images: [
            '/images/hotels/665fec2ee5ea32f30f25a9a386b3084f.png',
            '/images/hotels/abeb5b8a3ced0228e935c9ca0947afb3.png',
            '/images/hotels/5045c971eb49038bae0c72c8d11a9a77.png',
            '/images/hotels/e591abd0a4ec8c67c6ae5bd6a472cbf1.png',
            '/images/hotels/f8d9a59d757debbdb2a75d10f62a5db6.png',
        ],
        description:
            "<h3>Get the celebrity treatment with world-class service at M Hotel Makkah by Millennium</h3><p><span>Reliable info:</span> Guests say the description and photos for this property are accurate.</p><p>The M Hotel Makkah by Millennium is a five stars hotel located in the holy city of Makkah Al Mukarramah. Situated on Ibrahim Al Khalil street, just few minutes' drive to holy mosque, 60 and 25 minutes to the rites of pilgrimage. Guests can enjoy free WiFi throughout the property. Every room is air conditioned and includes a flat-screen TV. Certain units include a seating area where you can relax. You will find a kettle in the room. All rooms include a private bathroom. Guests can enjoy the on-site restaurant. The nearest airport is King Abdulaziz International Airport, 75 km from the property. Free Parking As Per The Hotel Availability.</p>",
        reviews: [
            {
                id: 1,
                name: 'John Doe',
                image: '/images/hotels/reviews/3b26e72b8ef0eb62323b57f2c94ada77.jpeg',
                rating: 4.5,
                review: 'I think you have made a real difference to my life and I am able to see with much more clarity what is typically going on for me I think you have made a real difference to my life and I am able to see with much more clarity what is typically going on for me',
                date: 'Jan 23, 2025',
            },
            {
                id: 4,
                name: 'John Doe',
                image: '/images/hotels/reviews/3b26e72b8ef0eb62323b57f2c94ada77.jpeg',
                rating: 4.5,
                review: 'I think you have made a real difference to my life and I am able to see with much more clarity what is typically going on for me I think you have made a real difference to my life and I am able to see with much more clarity what is typically going on for me',
                date: 'Jan 23, 2025',
            },
            {
                id: 5,
                name: 'John Doe',
                image: '/images/hotels/reviews/3b26e72b8ef0eb62323b57f2c94ada77.jpeg',
                rating: 4.5,
                review: 'I think you have made a real difference to my life and I am able to see with much more clarity what is typically going on for me I think you have made a real difference to my life and I am able to see with much more clarity what is typically going on for me',
                date: 'Jan 23, 2025',
            },
            {
                id: 6,
                name: 'John Doe',
                image: '/images/hotels/reviews/3b26e72b8ef0eb62323b57f2c94ada77.jpeg',
                rating: 4.5,
                review: 'I think you have made a real difference to my life and I am able to see with much more clarity what is typically going on for me I think you have made a real difference to my life and I am able to see with much more clarity what is typically going on for me',
                date: 'Jan 23, 2025',
            },
        ],
    },
    {
        id: 'hotel-1234',
        name: 'M Hotel Makkah by Millennum',
        city: 'Makkah',
        country: 'Saudi Arabia',
        address: 'Building, 2771 Ibrahim Al Khalil, St, Mecca, Saudi Arabia',
        class: '2 Star',
        price: 450,
        currency: 'USD',
        nearestLandmark: '2.57 Km from Masjid Al-Haram',
        rating: 4.5,
        isRecommended: true,
        amenities: {
            freeSiteParking: true,
            beds: 2,
            roomService: true,
            fullRefund: true,
            wifiAvailable: true,
            airConditioning: true,
        },
        isAvailable: true,
        images: [
            '/images/hotels/665fec2ee5ea32f30f25a9a386b3084f.png',
            '/images/hotels/abeb5b8a3ced0228e935c9ca0947afb3.png',
            '/images/hotels/5045c971eb49038bae0c72c8d11a9a77.png',
            '/images/hotels/e591abd0a4ec8c67c6ae5bd6a472cbf1.png',
            '/images/hotels/f8d9a59d757debbdb2a75d10f62a5db6.png',
        ],
        description:
            "<h3>Get the celebrity treatment with world-class service at M Hotel Makkah by Millennium</h3><p><span>Reliable info:</span> Guests say the description and photos for this property are accurate.</p><p>The M Hotel Makkah by Millennium is a five stars hotel located in the holy city of Makkah Al Mukarramah. Situated on Ibrahim Al Khalil street, just few minutes' drive to holy mosque, 60 and 25 minutes to the rites of pilgrimage. Guests can enjoy free WiFi throughout the property. Every room is air conditioned and includes a flat-screen TV. Certain units include a seating area where you can relax. You will find a kettle in the room. All rooms include a private bathroom. Guests can enjoy the on-site restaurant. The nearest airport is King Abdulaziz International Airport, 75 km from the property. Free Parking As Per The Hotel Availability.</p>",
        reviews: [
            {
                id: 1,
                name: 'John Doe',
                image: '/images/hotels/reviews/3b26e72b8ef0eb62323b57f2c94ada77.jpeg',
                rating: 4.5,
                review: 'I think you have made a real difference to my life and I am able to see with much more clarity what is typically going on for me I think you have made a real difference to my life and I am able to see with much more clarity what is typically going on for me',
                date: 'Jan 23, 2025',
            },
            {
                id: 4,
                name: 'John Doe',
                image: '/images/hotels/reviews/3b26e72b8ef0eb62323b57f2c94ada77.jpeg',
                rating: 4.5,
                review: 'I think you have made a real difference to my life and I am able to see with much more clarity what is typically going on for me I think you have made a real difference to my life and I am able to see with much more clarity what is typically going on for me',
                date: 'Jan 23, 2025',
            },
            {
                id: 5,
                name: 'John Doe',
                image: '/images/hotels/reviews/3b26e72b8ef0eb62323b57f2c94ada77.jpeg',
                rating: 4.5,
                review: 'I think you have made a real difference to my life and I am able to see with much more clarity what is typically going on for me I think you have made a real difference to my life and I am able to see with much more clarity what is typically going on for me',
                date: 'Jan 23, 2025',
            },
            {
                id: 6,
                name: 'John Doe',
                image: '/images/hotels/reviews/3b26e72b8ef0eb62323b57f2c94ada77.jpeg',
                rating: 4.5,
                review: 'I think you have made a real difference to my life and I am able to see with much more clarity what is typically going on for me I think you have made a real difference to my life and I am able to see with much more clarity what is typically going on for me',
                date: 'Jan 23, 2025',
            },
        ],
    },
    {
        id: 'hotel-1235',
        name: 'M Hotel Makkah by Millennum',
        city: 'Makkah',
        country: 'Saudi Arabia',
        address: 'Building, 2771 Ibrahim Al Khalil, St, Mecca, Saudi Arabia',
        class: '2 Star',
        price: 450,
        currency: 'USD',
        nearestLandmark: '2.57 Km from Masjid Al-Haram',
        rating: 4.5,
        isRecommended: true,
        amenities: {
            freeSiteParking: true,
            beds: 2,
            roomService: true,
            fullRefund: true,
            wifiAvailable: true,
            airConditioning: true,
        },
        isAvailable: true,
        images: [
            '/images/hotels/665fec2ee5ea32f30f25a9a386b3084f.png',
            '/images/hotels/abeb5b8a3ced0228e935c9ca0947afb3.png',
            '/images/hotels/5045c971eb49038bae0c72c8d11a9a77.png',
            '/images/hotels/e591abd0a4ec8c67c6ae5bd6a472cbf1.png',
            '/images/hotels/f8d9a59d757debbdb2a75d10f62a5db6.png',
        ],
        description:
            "<h3>Get the celebrity treatment with world-class service at M Hotel Makkah by Millennium</h3><p><span>Reliable info:</span> Guests say the description and photos for this property are accurate.</p><p>The M Hotel Makkah by Millennium is a five stars hotel located in the holy city of Makkah Al Mukarramah. Situated on Ibrahim Al Khalil street, just few minutes' drive to holy mosque, 60 and 25 minutes to the rites of pilgrimage. Guests can enjoy free WiFi throughout the property. Every room is air conditioned and includes a flat-screen TV. Certain units include a seating area where you can relax. You will find a kettle in the room. All rooms include a private bathroom. Guests can enjoy the on-site restaurant. The nearest airport is King Abdulaziz International Airport, 75 km from the property. Free Parking As Per The Hotel Availability.</p>",
        reviews: [
            {
                id: 1,
                name: 'John Doe',
                image: '/images/hotels/reviews/3b26e72b8ef0eb62323b57f2c94ada77.jpeg',
                rating: 4.5,
                review: 'I think you have made a real difference to my life and I am able to see with much more clarity what is typically going on for me I think you have made a real difference to my life and I am able to see with much more clarity what is typically going on for me',
                date: 'Jan 23, 2025',
            },
            {
                id: 4,
                name: 'John Doe',
                image: '/images/hotels/reviews/3b26e72b8ef0eb62323b57f2c94ada77.jpeg',
                rating: 4.5,
                review: 'I think you have made a real difference to my life and I am able to see with much more clarity what is typically going on for me I think you have made a real difference to my life and I am able to see with much more clarity what is typically going on for me',
                date: 'Jan 23, 2025',
            },
            {
                id: 5,
                name: 'John Doe',
                image: '/images/hotels/reviews/3b26e72b8ef0eb62323b57f2c94ada77.jpeg',
                rating: 4.5,
                review: 'I think you have made a real difference to my life and I am able to see with much more clarity what is typically going on for me I think you have made a real difference to my life and I am able to see with much more clarity what is typically going on for me',
                date: 'Jan 23, 2025',
            },
            {
                id: 6,
                name: 'John Doe',
                image: '/images/hotels/reviews/3b26e72b8ef0eb62323b57f2c94ada77.jpeg',
                rating: 4.5,
                review: 'I think you have made a real difference to my life and I am able to see with much more clarity what is typically going on for me I think you have made a real difference to my life and I am able to see with much more clarity what is typically going on for me',
                date: 'Jan 23, 2025',
            },
        ],
    },
];

export const products = [
    {
        id: 'product-123',
        title: 'Skullcandy - Crusher anc 2 wireless headphones',
        image: '/images/products/069a0857fe7da4976ba73bf5db64a055.jpeg',
        images: [
            '/images/products/069a0857fe7da4976ba73bf5db64a055.jpeg',
            '/images/products/55c3f663bd282f0325eab87ea068a11e.jpeg',
            '/images/products/33f1e0c5a7b0e2f947e18bbaa1f98631.jpeg',
        ],
        price: 19.0,
        currency: 'USD',
        description: 'Tigrai Coffee is a unique and delicious coffee that is made from the finest beans in the world.',
        sku: 'SKU: 1234567890',
        stock: 100,
        categories: ['Electronics', 'Headphones'],
        tags: ['Wireless', 'Noise-Cancelling', 'Bluetooth'],
        colors: ['Black', 'White', 'Red'],
        sizes: ['S', 'M', 'L'],
        weight: 10,
        weightUnit: 'Kg',
        dimensions: '17 1/2x20 5/8 "',
        status: 'active' as ProductStatus,
    },
    {
        id: 'product-124',
        title: 'Skullcandy - Crusher anc 2 wireless headphones',
        image: '/images/products/55c3f663bd282f0325eab87ea068a11e.jpeg',
        images: [
            '/images/products/069a0857fe7da4976ba73bf5db64a055.jpeg',
            '/images/products/55c3f663bd282f0325eab87ea068a11e.jpeg',
            '/images/products/33f1e0c5a7b0e2f947e18bbaa1f98631.jpeg',
        ],
        price: 19.0,
        currency: 'USD',
        description: 'Tigrai Coffee is a unique and delicious coffee that is made from the finest beans in the world.',
        sku: 'SKU: 1234567890',
        stock: 100,
        categories: ['Electronics', 'Headphones'],
        tags: ['Wireless', 'Noise-Cancelling', 'Bluetooth'],
        colors: ['Black', 'White', 'Red'],
        sizes: ['S', 'M', 'L'],
        weight: 10,
        weightUnit: 'Kg',
        dimensions: '17 1/2x20 5/8 "',
        status: 'active' as ProductStatus,
    },
    {
        id: 'product-125',
        title: 'Skullcandy - Crusher anc 2 wireless headphones',
        image: '/images/products/33f1e0c5a7b0e2f947e18bbaa1f98631.jpeg',
        images: [
            '/images/products/069a0857fe7da4976ba73bf5db64a055.jpeg',
            '/images/products/55c3f663bd282f0325eab87ea068a11e.jpeg',
            '/images/products/33f1e0c5a7b0e2f947e18bbaa1f98631.jpeg',
        ],
        price: 19.0,
        currency: 'USD',
        description: 'Tigrai Coffee is a unique and delicious coffee that is made from the finest beans in the world.',
        sku: 'SKU: 1234567890',
        stock: 100,
        categories: ['Electronics', 'Headphones'],
        tags: ['Wireless', 'Noise-Cancelling', 'Bluetooth'],
        colors: ['Black', 'White', 'Red'],
        sizes: ['S', 'M', 'L'],
        weight: 10,
        weightUnit: 'Kg',
        dimensions: '17 1/2x20 5/8 "',
        status: 'active' as ProductStatus,
    },
];

export const supportFaqs = [
    {
        type: 'Bookings',
        faqs: [
            {
                id: 1,
                question: 'What is the booking process?',
                answer: 'The booking process is simple and easy. You can book your flight online or through our customer service.',
            },
            {
                id: 2,
                question: 'What is the booking process?',
                answer: 'The booking process is simple and easy. You can book your flight online or through our customer service.',
            },
            {
                id: 3,
                question: 'What is the booking process?',
                answer: 'The booking process is simple and easy. You can book your flight online or through our customer service.',
            },
            {
                id: 4,
                question: 'What is the booking process?',
                answer: 'The booking process is simple and easy. You can book your flight online or through our customer service.',
            },
            {
                id: 5,
                question: 'What is the booking process?',
                answer: 'The booking process is simple and easy. You can book your flight online or through our customer service.',
            },
            {
                id: 6,
                question: 'What is the booking process?',
                answer: 'The booking process is simple and easy. You can book your flight online or through our customer service.',
            },
            {
                id: 7,
                question: 'What is the booking process?',
                answer: 'The booking process is simple and easy. You can book your flight online or through our customer service.',
            },
            {
                id: 8,
                question: 'What is the booking process?',
                answer: 'The booking process is simple and easy. You can book your flight online or through our customer service.',
            },
        ],
    },
    {
        type: 'Car Rentals',
        faqs: [
            {
                id: 1,
                question: 'What is the booking process?',
                answer: 'The booking process is simple and easy. You can book your flight online or through our customer service.',
            },
            {
                id: 2,
                question: 'What is the booking process?',
                answer: 'The booking process is simple and easy. You can book your flight online or through our customer service.',
            },
            {
                id: 3,
                question: 'What is the booking process?',
                answer: 'The booking process is simple and easy. You can book your flight online or through our customer service.',
            },
            {
                id: 4,
                question: 'What is the booking process?',
                answer: 'The booking process is simple and easy. You can book your flight online or through our customer service.',
            },
            {
                id: 5,
                question: 'What is the booking process?',
                answer: 'The booking process is simple and easy. You can book your flight online or through our customer service.',
            },
            {
                id: 6,
                question: 'What is the booking process?',
                answer: 'The booking process is simple and easy. You can book your flight online or through our customer service.',
            },
            {
                id: 7,
                question: 'What is the booking process?',
                answer: 'The booking process is simple and easy. You can book your flight online or through our customer service.',
            },
            {
                id: 8,
                question: 'What is the booking process?',
                answer: 'The booking process is simple and easy. You can book your flight online or through our customer service.',
            },
        ],
    },
    {
        type: 'Hotels',
        faqs: [
            {
                id: 1,
                question: 'What is the booking process?',
                answer: 'The booking process is simple and easy. You can book your flight online or through our customer service.',
            },
            {
                id: 2,
                question: 'What is the booking process?',
                answer: 'The booking process is simple and easy. You can book your flight online or through our customer service.',
            },
            {
                id: 3,
                question: 'What is the booking process?',
                answer: 'The booking process is simple and easy. You can book your flight online or through our customer service.',
            },
            {
                id: 4,
                question: 'What is the booking process?',
                answer: 'The booking process is simple and easy. You can book your flight online or through our customer service.',
            },
            {
                id: 5,
                question: 'What is the booking process?',
                answer: 'The booking process is simple and easy. You can book your flight online or through our customer service.',
            },
            {
                id: 6,
                question: 'What is the booking process?',
                answer: 'The booking process is simple and easy. You can book your flight online or through our customer service.',
            },
            {
                id: 7,
                question: 'What is the booking process?',
                answer: 'The booking process is simple and easy. You can book your flight online or through our customer service.',
            },
            {
                id: 8,
                question: 'What is the booking process?',
                answer: 'The booking process is simple and easy. You can book your flight online or through our customer service.',
            },
        ],
    },
];

export const notifications: Notification[] = [
    {
        id: '1',
        name: 'Ellie',
        action: 'joined team developers',
        date: '04 April, 2021',
        time: '04:00 PM',
        avatarSrc: '/images/08e455fe112b5aa889f8276e41832a747a9bda45.png',
    },
    {
        id: '2',
        name: 'Jenny',
        action: 'joined team HR',
        date: '04 April, 2021',
        time: '04:00 PM',
        avatarSrc: '/images/d5460fde5513fbd696b51c8002961df3af560c0c.png',
    },
    {
        id: '3',
        name: 'Adam',
        action: 'got employee of the month',
        date: '03 April, 2021',
        time: '02:00 PM',
        avatarSrc: '/images/aac6b1b18acee54880feb3c84cfacdb2ff89076d.png',
    },
    {
        id: '4',
        name: 'Robert',
        action: 'joined team design',
        date: '02 April, 2021',
        time: '02:00 PM',
        avatarSrc: '/images/1994067c3ac3d40d2341bd81bd13e2e7f755bf0d.png',
    },
];

export const promotions: Promotion[] = [
    {
        id: '1',
        name: 'Winter Special',
        type: 'percentage off',
        startDate: '04 April, 2021',
        endDate: '04:00 PM',
        discountAmount: '15%',
        status: 'active',
    },
    {
        id: '2',
        name: 'Free weekend stay',
        type: 'buy x, get y free',
        startDate: '04 April, 2021',
        endDate: '04:00 PM',
        discountAmount: 'buy 2 nights, get 1',
        status: 'active',
    },
    {
        id: '3',
        name: 'Winter Special',
        type: 'percentage off',
        startDate: '04 April, 2021',
        endDate: '04:00 PM',
        discountAmount: '15%',
        status: 'active',
    },
];

export const bookings: Booking[] = [
    {
        id: '#1402',
        service: 'Hotel Booking-Lake View Resort',
        date: 'Jan 3, 2025',
        amount: '180',
        status: 'Confirmed',
    },
    {
        id: '#1403',
        service: 'Hotel Booking-Lake View Resort',
        date: 'Jan 3, 2025',
        amount: '180',
        status: 'Pending',
    },
    {
        id: '#1404',
        service: 'Hotel Booking-Lake View Resort',
        date: 'Jan 3, 2025',
        amount: '180',
        status: 'Confirmed',
    },
    {
        id: '#1405',
        service: 'Hotel Booking-Lake View Resort',
        date: 'Jan 3, 2025',
        amount: '180',
        status: 'Awaiting payment',
    },
    {
        id: '#1406',
        service: 'Hotel Booking-Lake View Resort',
        date: 'Jan 3, 2025',
        amount: '180',
        status: 'Cancelled',
    },
    {
        id: '#1407',
        service: 'Hotel Booking-Lake View Resort',
        date: 'Jan 3, 2025',
        amount: '180',
        status: 'Cancelled',
    },
    {
        id: '#1408',
        service: 'Hotel Booking-Lake View Resort',
        date: 'Jan 3, 2025',
        amount: '180',
        status: 'Cancelled',
    },
];

export const transactions: Transaction[] = [
    {
        id: '#1402',
        service: 'Hotel Booking-Lake View Resort',
        date: 'Jan 3, 2025',
        amount: '180',
        status: 'Paid',
    },
    {
        id: '#1403',
        service: 'Hotel Booking-Lake View Resort',
        date: 'Jan 3, 2025',
        amount: '180',
        status: 'Unpaid',
    },
    {
        id: '#1404',
        service: 'Hotel Booking-Lake View Resort',
        date: 'Jan 3, 2025',
        amount: '180',
        status: 'Paid',
    },
    {
        id: '#1405',
        service: 'Hotel Booking-Lake View Resort',
        date: 'Jan 3, 2025',
        amount: '180',
        status: 'Unpaid',
    },
];

export const documents: UploadDocument[] = [
    {
        id: '1',
        title: 'Conflict of interest policy',
        description: 'Defines how conflicts of interest are disclosed and managed.',
    },
    {
        id: '2',
        title: 'Conflict of interest policy',
        description: 'Defines how conflicts of interest are disclosed and managed.',
    },
    {
        id: '3',
        title: 'Conflict of interest policy',
        description: 'Defines how conflicts of interest are disclosed and managed.',
    },
    {
        id: '4',
        title: 'Conflict of interest policy',
        description: 'Defines how conflicts of interest are disclosed and managed.',
    },
    {
        id: '5',
        title: 'Conflict of interest policy',
        description: 'Defines how conflicts of interest are disclosed and managed.',
    },
    {
        id: '6',
        title: 'Conflict of interest policy',
        description: 'Defines how conflicts of interest are disclosed and managed.',
    },
    {
        id: '7',
        title: 'Conflict of interest policy',
        description: 'Defines how conflicts of interest are disclosed and managed.',
    },
    {
        id: '8',
        title: 'Conflict of interest policy',
        description: 'Defines how conflicts of interest are disclosed and managed.',
    },
];

export const communications: Communication[] = [
    {
        id: '1',
        title: 'Company Achieves 30% YOY Growth',
        description: 'Details on how strategic initiatives led to this milestone.',
    },
    {
        id: '2',
        title: 'FAQS',
        description: 'Details on how strategic initiatives led to this milestone.',
    },
    {
        id: '3',
        title: 'Important announcement',
        description: 'Details on how strategic initiatives led to this milestone.',
    },
    {
        id: '4',
        title: 'Company Achieves 30% YOY Growth',
        description: 'Details on how strategic initiatives led to this milestone.',
    },
];

export const investmentOpportunities: InvestmentOpportunity[] = [
    {
        id: '1',
        title: 'Renewable Energy Investment',
        description: 'ROI 75%',
        images: [
            '/images/6c6b763f8fce7c1bc2f4c8be18fd392682af9ea7.jpg',
            '/images/b2fa18d21d777e136128a76ddfbc34884dc595b1.png',
            '/images/d9843edbaf415b32d5746f5e8a50a6d775812a46.png',
            '/images/dea8cc16cba430ac473d960fa6372707.jpeg',
            '/images/e7454ba1027393497ca891f96c374f3b.png',
            '/images/ee9590cbad6f65ebffdcb13f1ee8077f.png',
            '/images/456850b4ef9d36d6d42a22ffeb4934be.png',
            '/images/318760bcab5477808abef02bbc27370e.png',
        ],
    },
    {
        id: '2',
        title: 'Renewable Energy Investment',
        description: 'ROI 75%',
        images: [
            '/images/6c6b763f8fce7c1bc2f4c8be18fd392682af9ea7.jpg',
            '/images/b2fa18d21d777e136128a76ddfbc34884dc595b1.png',
            '/images/d9843edbaf415b32d5746f5e8a50a6d775812a46.png',
            '/images/dea8cc16cba430ac473d960fa6372707.jpeg',
            '/images/e7454ba1027393497ca891f96c374f3b.png',
            '/images/ee9590cbad6f65ebffdcb13f1ee8077f.png',
            '/images/456850b4ef9d36d6d42a22ffeb4934be.png',
            '/images/318760bcab5477808abef02bbc27370e.png',
        ],
    },
    {
        id: '3',
        title: 'Renewable Energy Investment',
        description: 'ROI 75%',
        images: [
            '/images/6c6b763f8fce7c1bc2f4c8be18fd392682af9ea7.jpg',
            '/images/b2fa18d21d777e136128a76ddfbc34884dc595b1.png',
            '/images/d9843edbaf415b32d5746f5e8a50a6d775812a46.png',
            '/images/dea8cc16cba430ac473d960fa6372707.jpeg',
            '/images/e7454ba1027393497ca891f96c374f3b.png',
            '/images/ee9590cbad6f65ebffdcb13f1ee8077f.png',
            '/images/456850b4ef9d36d6d42a22ffeb4934be.png',
            '/images/318760bcab5477808abef02bbc27370e.png',
        ],
    },
    {
        id: '4',
        title: 'Renewable Energy Investment',
        description: 'ROI 75%',
        images: [
            '/images/6c6b763f8fce7c1bc2f4c8be18fd392682af9ea7.jpg',
            '/images/b2fa18d21d777e136128a76ddfbc34884dc595b1.png',
            '/images/d9843edbaf415b32d5746f5e8a50a6d775812a46.png',
            '/images/dea8cc16cba430ac473d960fa6372707.jpeg',
            '/images/e7454ba1027393497ca891f96c374f3b.png',
            '/images/ee9590cbad6f65ebffdcb13f1ee8077f.png',
            '/images/456850b4ef9d36d6d42a22ffeb4934be.png',
            '/images/318760bcab5477808abef02bbc27370e.png',
        ],
    },
];

export const topStories = [
    {
        id: '1',
        story: 'Details on how strategic initiatives led to this milestone.',
    },
    {
        id: '2',
        story: 'Details on how strategic initiatives led to this milestone.',
    },
    {
        id: '3',
        story: 'Details on how strategic initiatives led to this milestone.',
    },
    {
        id: '4',
        story: 'Details on how strategic initiatives led to this milestone.',
    },
];

export const corporateGatherings: CorporateGathering[] = [
    {
        id: '1',
        title: 'Opening Day of Boating Season, Seattle WA',
        description:
            'Of course the Puget Sound is very watery, and where there is water, there are boats. Today is the Grand Opening of Boating Season when traffic gets stalled in the University District (UW) while the Montlake Bridge',
        images: [
            '/images/93d17dd031277c93ed2aebbae0231b2c768e5386.jpg',
            '/images/b2fa18d21d777e136128a76ddfbc34884dc595b1.png',
            '/images/d9843edbaf415b32d5746f5e8a50a6d775812a46.png',
            '/images/dea8cc16cba430ac473d960fa6372707.jpeg',
            '/images/e7454ba1027393497ca891f96c374f3b.png',
            '/images/ee9590cbad6f65ebffdcb13f1ee8077f.png',
            '/images/456850b4ef9d36d6d42a22ffeb4934be.png',
            '/images/318760bcab5477808abef02bbc27370e.png',
        ],
        date: 'August 18 , 2022',
        user: {
            id: '1',
            name: 'James',
            avatar: '/images/avatars/28a24f9e47b18684b5d707d49f37f35801d9569f.jpg',
        },
    },
    {
        id: '2',
        title: 'How to choose the right laptop for programming',
        description:
            'Choosing the right laptop for programming can be a tough process. It’s easy to get confused while researching the various options. There are many different laptop models out there, each with a different set of trade-offs',
        images: [
            '/images/6fb1fe2b2ad44be4147a5f6065cee133ba004bff.jpg',
            '/images/b2fa18d21d777e136128a76ddfbc34884dc595b1.png',
            '/images/d9843edbaf415b32d5746f5e8a50a6d775812a46.png',
            '/images/dea8cc16cba430ac473d960fa6372707.jpeg',
            '/images/e7454ba1027393497ca891f96c374f3b.png',
            '/images/ee9590cbad6f65ebffdcb13f1ee8077f.png',
            '/images/456850b4ef9d36d6d42a22ffeb4934be.png',
            '/images/318760bcab5477808abef02bbc27370e.png',
        ],
        date: 'August 18 , 2022',
        user: {
            id: '2',
            name: 'Louis Hoebregts',
            avatar: '/images/avatars/b1d35c6023241fdd0f610c113af537d254c750ec.jpg',
        },
    },
    {
        id: '3',
        title: 'How we built the first real self-driving car',
        description:
            'Electric self-driving cars will save millions of lives and significantly accelerate the world’s transition to sustainable energy, but only when',
        images: [
            '/images/b1468b4324cc4a1a9a44eede8e228ae756f3d1c7.jpg',
            '/images/b2fa18d21d777e136128a76ddfbc34884dc595b1.png',
            '/images/d9843edbaf415b32d5746f5e8a50a6d775812a46.png',
            '/images/dea8cc16cba430ac473d960fa6372707.jpeg',
            '/images/e7454ba1027393497ca891f96c374f3b.png',
            '/images/ee9590cbad6f65ebffdcb13f1ee8077f.png',
            '/images/456850b4ef9d36d6d42a22ffeb4934be.png',
            '/images/318760bcab5477808abef02bbc27370e.png',
        ],
        date: 'August 18 , 2022',
        user: {
            id: '2',
            name: 'Mary',
            avatar: '/images/avatars/fb0fb45419e0b4ae59e8263cb8acb9810346f4a3.jpg',
        },
    },
];

export const news: News[] = [
    {
        id: '1',
        title: 'How to Drive a Car Safely',
        description:
            'Ah, the joy of the open road—it’s a good feeling. But if you’re new to driving, you may feel a little nervous about getting behind the wheel. Don’t worry. While it’s true that accidents can happen to anybody, there are things you can do to drive safely and do your best to avoid them.',
        image: '/images/9cbf6b18abeafddb465c18c7fe0bfea9fd9ccbc6.jpg',
    },
    {
        id: '2',
        title: 'How to Make Dance Music',
        description:
            "Download torrents from verified or trusted uploaders. If you're a BitTorrent user looking for safety tips, use this method. Both of the big-name BitTorrent indexers (The Pirate Bay and KickAssTorrents) use symbols to highlight torrents uploaded by verified users.",
        image: '/images/542ce661ad0c29a4b01bd804ea5ef5cbc94ef6e3.jpg',
    },
    {
        id: '3',
        title: 'Why I Stopped Using Multiple Monitor',
        description:
            'A Single Monitor Manifesto — Many developers believe multiple monitors improve productivity. Studies have proven it, right? Well, keep in mind, many of those studies are commissioned from monitor manufacturers like',
        image: '/images/d3d7677c6148b155fb6f9293382485c3fc92c73b.jpg',
    },
];

export const refundRequests: RefundRequest[] = [
    {
        id: '1',
        reason: 'I want my money back',
        date: 'August 18 , 2022',
        user: {
            id: '1',
            name: 'James',
            avatar: '/images/avatars/28a24f9e47b18684b5d707d49f37f35801d9569f.jpg',
            rating: 3.5,
        },
    },
    {
        id: '2',
        reason: 'I want my money back',
        date: 'August 18 , 2022',
        user: {
            id: '2',
            name: 'Louis Hoebregts',
            avatar: '/images/avatars/b1d35c6023241fdd0f610c113af537d254c750ec.jpg',
            rating: 3.2,
        },
    },
    {
        id: '3',
        reason: 'I want my money back',
        date: 'August 18 , 2022',
        user: {
            id: '2',
            name: 'Mary',
            avatar: '/images/avatars/fb0fb45419e0b4ae59e8263cb8acb9810346f4a3.jpg',
            rating: 4.5,
        },
    },
];
