import Footer from '@/components/website/footer';
import Heading from '@/components/website/heading';
import HeroSection from '@/components/website/hero-section';
import Section from '@/components/website/section';
import { cn, isOdd } from '@/lib/utils';
import { SharedData } from '@/types';
import { PlaceSection, VisitTigariPlace } from '@/types/website';
import { Head, usePage } from '@inertiajs/react';

interface PageProps extends SharedData {
    place: VisitTigariPlace;
}
export default function VisitTigariPlacePage() {
    const { place } = usePage<PageProps>().props;
    const topSection = place.sections.find((section) => !section.image);
    const locations = place.sections.filter((section) => section.id != topSection?.id);

    return (
        <>
            <Head title={place.title}></Head>

            {/* Hero Section */}
            <HeroSection
                title={place.title}
                subtitle={place.excerpt}
                // backgroundImage="/images/banners/a84b4bc85ef2c83de0f9afbd0e33d008.png"
                backgroundImage={place.banner_image}
            />

            <main className="mx-auto max-w-7xl px-3 lg:px-0">
                <Destinations className="" images={place.feature_images} topSection={topSection} />
                <Locations className="pt-10" locations={locations} />
            </main>

            <Footer showPlanTrip={false} />
        </>
    );
}

function Destinations({ images, topSection, className }: { images: string[]; topSection: PlaceSection | undefined; className?: string }) {
    return (
        <Section className={cn('py-0', className)}>
            {topSection && <Heading heading={topSection.heading} description={topSection.content} />}

            {images.length > 0 && (
                <div className="my-8 flex flex-col gap-5 md:flex-row">
                    {images.map((image, index) => (
                        <div className="h-60 w-full md:h-80" key={index}>
                            <img src={image} alt="Gheralta Mountains" className="h-full w-full rounded-md object-cover" />
                        </div>
                    ))}
                </div>
            )}
        </Section>
    );
}

function Locations({ locations, className }: { locations: PlaceSection[]; className?: string }) {
    let iteration = 0;
    return (
        <Section className={cn('py-0', className)}>
            <div className="mb-12 grid gap-8">
                {locations.map((location) => {
                    iteration += location.image ? 1 : 0;
                    return (
                        <>
                            {!location.image ? (
                                <Heading heading={location.heading} description={location.content} />
                            ) : (
                                <div className="grid grid-cols-1 gap-5 md:grid-cols-2" key={location.id}>
                                    <div className={`h-48 md:h-72 ${isOdd(iteration) ? 'order-first' : 'order-first md:order-last'}`}>
                                        <img src={location.image} alt={location.heading} className="h-full w-full rounded object-cover" />
                                    </div>
                                    <div className="">
                                        {location.heading && <h5 className="text-theme-gray pb-1 text-base font-semibold">{location.heading}</h5>}

                                        <p className="text-theme-gray pb-2 text-base font-normal">{location.content}</p>
                                        {/* <span className="text-theme capitalize">{location.duration}</span> */}
                                    </div>
                                </div>
                            )}
                        </>
                    );
                })}
            </div>
        </Section>
    );
}
