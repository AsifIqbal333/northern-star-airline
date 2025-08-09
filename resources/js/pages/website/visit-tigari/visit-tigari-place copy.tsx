import Footer from '@/components/website/footer';
import Heading from '@/components/website/heading';
import HeroSection from '@/components/website/hero-section';
import Section from '@/components/website/section';
import { cn, isOdd } from '@/lib/utils';
import { Head } from '@inertiajs/react';

export default function VisitTigariPlace() {
    return (
        <>
            <Head title="Gheralta Mountains"></Head>

            {/* Hero Section */}
            <HeroSection
                title="gheralta mountains"
                subtitle="Explore beautiful destination and landmarks of tigrai."
                backgroundImage="/images/banners/a84b4bc85ef2c83de0f9afbd0e33d008.png"
            />

            <main className="mx-auto max-w-7xl px-3 lg:px-0">
                <Destinations className="" />
                <Locations className="pt-10" />
            </main>

            <Footer showPlanTrip={false} />
        </>
    );
}

function Destinations({ className }: { className?: string }) {
    const images = [
        '/images/4d663130f4d16f8878db263ceb22dd9aa075e2c7.jpg',
        '/images/4d663130f4d16f8878db263ceb22dd9aa075e2c7.jpg',
        '/images/4d663130f4d16f8878db263ceb22dd9aa075e2c7.jpg',
    ];
    return (
        <Section className={cn('py-0', className)}>
            <Heading
                heading="A haven for adventurers and history enthusiasts!"
                description="Nestled in the heart of Ethiopia, the Gheralta Mountains offer a breathtaking blend of adventure and history. Towering sandstone cliffs challenge thrill-seekers with exhilarating hikes, while hidden within these rugged landscapes lie ancient rock-hewn churches, some dating back to the 4th century. Whether you're scaling dramatic peaks for panoramic views or exploring centuries-old frescoes and sacred sites, Gheralta is a destination where nature and heritage come together in an unforgettable journey."
            />

            <div className="my-8 flex flex-col gap-5 md:flex-row">
                {images.map((image, index) => (
                    <div className="h-60 w-full md:h-80" key={index}>
                        <img src={image} alt="Gheralta Mountains" className="h-full w-full rounded-md object-cover" />
                    </div>
                ))}
            </div>
        </Section>
    );
}

function Locations({ className }: { className?: string }) {
    const locations = [
        {
            id: 'location-123',
            title: 'Abuna Yemata Guh Trek',
            description:
                'One of Ethiopia’s most famous and exhilarating hikes, the Abuna Yemata Guh trek is not for the faint-hearted. The trail features a steep, near-vertical rock climb requiring handholds and footholds, making it an adrenaline-pumping adventure. However, the effort is well worth it—at the summit, hikers are rewarded with stunning panoramic views of the surrounding mountains and valleys. The highlight of this trek is the rock-hewn church of Abuna Yemata Guh, perched at the peak and adorned with ancient frescoes and religious paintings that date back over a thousand years.',
            image: '/images/d9843edbaf415b32d5746f5e8a50a6d775812a46.png',
            duration: '2-3 hours duration',
        },
        {
            id: 'location-124',
            title: 'Maryam Korkor Trail',
            description:
                'The Maryam Korkor trail offers a more moderate hike while still providing breathtaking scenery. This route takes you through vast plateaus, winding footpaths, and striking rock formations before reaching the magnificent church of Maryam Korkor. This church, carved into a sheer rock face, boasts impressive architectural details and mesmerizing religious artwork. Along the way, you’ll enjoy sweeping views of the Gheralta landscape, with its golden-hued cliffs and rolling hills stretching as far as the eye can see.',
            image: '/images/d9843edbaf415b32d5746f5e8a50a6d775812a46.png',
            duration: '2-3 hours duration',
        },
        {
            id: 'location-125',
            title: 'Debre Tsion Route',
            description:
                'For those seeking a more peaceful and off-the-beaten-path experience, the Debre Tsion route is a perfect choice. This lesser-known hike leads to the secluded Debre Tsion monastery, which remains one of Gheralta’s most preserved and untouched religious sites. The journey takes you through narrow gorges, quiet plateaus, and stunning rocky landscapes with minimal crowds. Once at the top, visitors can admire the monastery’s stunning frescoes, intricate carvings, and the tranquility of its isolated surroundings.',
            image: '/images/d9843edbaf415b32d5746f5e8a50a6d775812a46.png',
            duration: '2-3 hours duration',
        },
    ];
    return (
        <Section className={cn('py-0', className)}>
            <Heading
                heading="Best Hiking Routes in Gheralta"
                description="Gheralta is a paradise for hikers, offering trails that blend adventure with history. Whether you're looking for a challenging climb or a scenic trek, these routes will lead you through breathtaking landscapes and ancient treasures."
            />

            <div className="my-12 grid grid-cols-1 gap-8">
                {locations.map((location, index: number) => (
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2" key={location.id}>
                        <div className={`h-48 md:h-72 ${isOdd(index) ? 'order-first' : 'order-first md:order-last'}`}>
                            <img src={location.image} alt={location.title} className="h-full w-full rounded object-cover" />
                        </div>
                        <div className="">
                            <p className="text-theme-gray pb-2 text-base font-normal">{location.description}</p>
                            <span className="text-theme capitalize">{location.duration}</span>
                        </div>
                    </div>
                ))}
            </div>
        </Section>
    );
}
