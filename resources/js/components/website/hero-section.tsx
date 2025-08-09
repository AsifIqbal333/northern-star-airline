import { Link } from '@inertiajs/react';
import { Button } from '../ui/button';
import Navbar from './navbar';

interface HeroSectionProps {
    title: string;
    subtitle: string;
    buttonLabel?: string;
    buttonLink?: string;
    backgroundImage: string;
    elementId?: string;
}

export default function HeroSection({ title, subtitle, buttonLabel, backgroundImage, buttonLink = route('homepage'), elementId }: HeroSectionProps) {
    const scrollToSection = () => {
        const element = document.getElementById(elementId!);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };
    return (
        <section className="relative flex min-h-full w-full flex-col md:min-h-screen">
            {/* Background Image */}
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${backgroundImage})` }} />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black opacity-60" />

            {/* Navbar layered on top (absolute), but not fixed to the viewport */}
            <header>
                <Navbar />
            </header>

            {/* Hero Text Content */}
            {/* Use z-10 here, which is below z-50 of the navbar/menu */}
            <div className="relative z-10 mt-20 flex flex-1 flex-col justify-center px-4 md:mt-32">
                <div className="pb-10 text-center md:pb-0">
                    <h1 className="mx-auto mb-1 max-w-lg text-lg text-white capitalize md:mb-3 md:text-xl lg:text-2xl xl:text-4xl">{title}</h1>
                    <p className="mb-6 text-sm text-white md:text-base">{subtitle}</p>
                    {buttonLabel &&
                        (elementId ? (
                            <Button onClick={scrollToSection} variant="theme" className="px-6 py-3 capitalize">
                                {buttonLabel}
                            </Button>
                        ) : (
                            <Link href={buttonLink}>
                                <Button variant="theme" className="px-6 py-3 capitalize">
                                    {buttonLabel}
                                </Button>
                            </Link>
                        ))}
                </div>
            </div>

            {/* Curved Divider (Wave) */}
            <div className="relative z-10 w-full">
                <div className="aspect-[10/1] w-full">
                    <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" viewBox="0 0 1200 120">
                        <path d="M0,0 C600,100 600,100 1200,0 L1200,120 L0,120 Z" fill="#fff" />
                    </svg>
                </div>
            </div>
        </section>
    );
}
