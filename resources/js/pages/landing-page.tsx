import LanguageSelector from '@/components/language';
import { Button } from '@/components/ui/button';
import FollowSocialMedia from '@/components/website/follow-social-media';
import GetInTouch from '@/components/website/get-in-touch';
import Heading from '@/components/website/heading';
import LeadershipTeam from '@/components/website/leadership';
import Section from '@/components/website/section';
import { Head } from '@inertiajs/react';
import { trans } from 'laravel-translator';
import { Copyright, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeroSectionProps {
    title: string;
    subtitle: string;
    buttonLabel: string;
    elementId: string;
    backgroundImage: string;
}

export default function LandingPage() {
    return (
        <>
            <Head title={trans('landing.title')}></Head>

            {/* Hero Section */}
            <HeroSection
                title={trans('landing.bannerTitle')}
                subtitle={trans('landing.bannerSubTitle')}
                buttonLabel={trans('landing.bannerBtnText')}
                elementId="about-tigari"
                backgroundImage="/images/banners/e7a76925bd765bbf37c1123b8194a7f1.png"
            />

            {/* Example next section content */}
            <main className="mx-auto max-w-7xl px-3 lg:px-0">
                <Section id="about-tigari" className="">
                    <Heading heading={trans('landing.aboutUs')} description="" />

                    <div className="mt-5 space-y-8 md:mt-10">
                        <div className="border-theme h-full flex-1 border-l-2 pl-3 md:mt-10">
                            <h3 className="z-higher mb-2 text-base font-medium capitalize md:text-lg">
                                <span>{trans('landing.aboutUsTitle')}</span>
                                <br />
                                <span>{trans('landing.bridgingTheDots')}</span>
                            </h3>
                            <p className="text-theme-gray text-base font-normal">{trans('landing.aboutUsDescription')}</p>
                        </div>
                        <div className="border-theme h-full flex-1 border-l-2 pl-3">
                            <h3 className="z-higher mb-2 text-base font-medium capitalize md:text-lg">{trans('landing.ourIntegratedPortfolio')}</h3>
                            <div className="pl-5">
                                <ul className="text-theme-gray list-inside list-disc text-base font-normal">
                                    <li>{trans('landing.integratedPortfolioService1')}</li>
                                    <li>{trans('landing.integratedPortfolioService2')}</li>
                                    <li>{trans('landing.integratedPortfolioService3')}</li>
                                    <li>{trans('landing.integratedPortfolioService4')}</li>
                                    <li>{trans('landing.integratedPortfolioService5')}</li>
                                    <li>{trans('landing.integratedPortfolioService6')}</li>
                                </ul>
                            </div>
                        </div>
                        <div className="border-theme h-full flex-1 border-l-2 pl-3 md:mt-10">
                            <p className="text-theme-gray text-base font-normal">{trans('landing.ourMainHub')}</p>
                        </div>
                    </div>
                </Section>

                <Section id="leadership" className="mt-3 pt-0 pb-12 md:mt-10">
                    <LeadershipTeam />
                </Section>

                <Section id="our-services" className="mt-2 pt-0 pb-12 md:mt-10">
                    <Heading heading={trans('landing.ourServices')} description="" />

                    <div className="mt-5 space-y-8 md:mt-10">
                        <div className="border-theme h-full flex-1 border-l-2 pl-3">
                            <h3 className="z-higher mb-2 text-base font-medium capitalize md:text-lg">{trans('landing.service1Title')}</h3>
                            <p className="text-theme-gray text-base font-normal">{trans('landing.service1Description')}</p>
                        </div>
                        <div className="border-theme h-full flex-1 border-l-2 pl-3">
                            <h3 className="z-higher mb-2 text-base font-medium capitalize md:text-lg">{trans('landing.service2Title')}</h3>
                            <div className="pl-5">
                                <ul className="text-theme-gray list-inside list-disc text-base font-normal">
                                    <li>
                                        <strong>{trans('landing.pilotTraining')}</strong>: {trans('landing.pilotTrainingDesc')}
                                    </li>
                                    <li>
                                        <strong>{trans('landing.commercialTraining')}</strong>: {trans('landing.commercialTrainingDesc')}
                                    </li>
                                    <li>
                                        <strong>{trans('landing.maintenanceTraining')}</strong>: {trans('landing.maintenanceTrainingDesc')}
                                    </li>
                                    <li>{trans('landing.service2Item1')}</li>
                                    <li>{trans('landing.service2Item2')}</li>
                                </ul>
                            </div>
                        </div>
                        <div className="border-theme h-full flex-1 border-l-2 pl-3">
                            <h3 className="z-higher mb-2 text-base font-medium capitalize md:text-lg">{trans('landing.service3Title')}</h3>
                            <p className="text-theme-gray text-base font-normal">{trans('landing.service3Description')}</p>
                            {/* <div className="pl-5">
                                <ul className="text-theme-gray list-inside list-disc text-base font-normal">
                                    <li>
                                        <strong>{trans('landing.service3Title1')}</strong>: {trans('landing.service3Desc1')}
                                    </li>
                                    <li>
                                        <strong>{trans('landing.service3Title2')}</strong>: {trans('landing.service3Desc2')}
                                    </li>
                                    <li>
                                        <strong>{trans('landing.service3Title3')}</strong>: {trans('landing.service3Desc3')}
                                    </li>
                                </ul>
                            </div> */}
                        </div>
                    </div>
                </Section>

                <Section id="why-choose-us" className="mt-2 pt-0 pb-12 md:mt-10">
                    <Heading heading={trans('landing.whyChooseUs')} description="" />

                    <div className="mt-5 space-y-8 md:mt-10">
                        <div className="border-theme h-full flex-1 border-l-2 pl-3">
                            <h3 className="z-higher mb-2 text-base font-medium capitalize md:text-lg">{trans('landing.choose1Title')}</h3>
                            <p className="text-theme-gray text-base font-normal">{trans('landing.choose1Desc')}</p>
                        </div>
                        <div className="border-theme h-full flex-1 border-l-2 pl-3">
                            <h3 className="z-higher mb-2 text-base font-medium capitalize md:text-lg">{trans('landing.choose2Title')}</h3>
                            <p className="text-theme-gray text-base font-normal">{trans('landing.choose2Desc')}</p>
                        </div>
                        <div className="border-theme h-full flex-1 border-l-2 pl-3">
                            <h3 className="z-higher mb-2 text-base font-medium capitalize md:text-lg">{trans('landing.choose3Title')}</h3>
                            <p className="text-theme-gray text-base font-normal">{trans('landing.choose3Desc')}</p>
                        </div>
                    </div>
                </Section>

                <Section id="contact-us" className="mt-5 pt-0 pb-12">
                    <GetInTouch />
                </Section>
            </main>

            <Footer />
        </>
    );
}

function Navbar() {
    const menus = [
        {
            key: 'about-tigari',
            value: trans('landing.aboutTigari'),
        },
        {
            key: 'leadership',
            value: trans('landing.leadership'),
        },
        {
            key: 'our-services',
            value: trans('landing.ourServices'),
        },
        {
            key: 'why-choose-us',
            value: trans('landing.whyChooseUs'),
        },
        {
            key: 'contact-us',
            value: trans('landing.contactUs'),
        },
    ];
    const [isOpen, setIsOpen] = useState(false);
    const scrollToSection = (elementId: string) => {
        const element = document.getElementById(elementId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };
    return (
        <nav className="absolute top-0 left-0 z-50 w-full px-4 py-4">
            <div className="container mx-auto flex max-w-7xl items-center justify-between">
                {/* Logo & Brand */}
                <div className="flex items-center gap-3 space-x-2">
                    <a className="rounded bg-white p-1" href="/">
                        <img src="/logo.png" alt="Logo" className="h-10 w-auto md:h-12" />
                    </a>
                    {/* <img src="/logo.png" alt="Logo" className="h-12 w-auto" /> */}
                    {/* <span className="text-xl font-bold text-white">Tigrai Tourism</span> */}
                    {/* Desktop Nav Links */}
                    <div className="hidden space-x-6 md:flex">
                        {menus.map((item) => (
                            <a
                                key={item.key}
                                href={`#${item.key}`}
                                className="text-white transition hover:text-gray-200"
                                onClick={(e) => {
                                    e.preventDefault();
                                    scrollToSection(item.key);
                                }}
                            >
                                {item.value}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Desktop Login Button */}
                {/* <div className="hidden md:block">
                    <button className="rounded bg-yellow-500 px-4 py-2 text-white transition hover:bg-yellow-600">Login</button>
                </div> */}

                {/* Mobile Menu Toggle */}
                <button className="text-white md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle Menu">
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Dropdown Menu */}
            {isOpen && (
                // Also apply z-50 or a similarly high z-index here
                <div className="bg-opacity-70 relative z-50 mt-2 bg-black px-4 py-2 md:hidden">
                    {menus.map((item) => (
                        <a
                            key={item.key}
                            href={`#${item.key}`}
                            className="block py-2 text-white transition hover:text-gray-200"
                            onClick={(e) => {
                                e.preventDefault();
                                scrollToSection(item.key);
                            }}
                        >
                            {item.value}
                        </a>
                    ))}
                    {/* <button className="mt-2 rounded bg-yellow-500 px-4 py-2 text-white transition hover:bg-yellow-600">Login</button> */}
                </div>
            )}
        </nav>
    );
}

function HeroSection({ title, subtitle, buttonLabel, elementId, backgroundImage }: HeroSectionProps) {
    const scrollToSection = () => {
        const element = document.getElementById(elementId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };
    return (
        <section className="relative flex min-h-full w-full flex-col md:min-h-screen">
            {/* Background Image */}
            <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${backgroundImage})` }} />

            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-black opacity-50" />

            {/* Navbar layered on top (absolute), but not fixed to the viewport */}
            <Navbar />

            {/* Hero Text Content */}
            {/* Use z-10 here, which is below z-50 of the navbar/menu */}
            <div className="relative z-10 mt-20 flex flex-1 flex-col justify-center px-4 md:mt-32">
                <div className="pb-10 text-center md:pb-0">
                    <h1 className="mx-auto mb-1 max-w-lg text-lg text-white capitalize md:mb-3 md:text-xl lg:text-2xl xl:text-4xl">{title}</h1>
                    <p className="mb-6 text-sm text-white md:text-base">{subtitle}</p>
                    <button
                        className="bg-theme cursor-pointer rounded-full px-6 py-3 text-white transition hover:bg-yellow-600"
                        onClick={scrollToSection}
                    >
                        {buttonLabel}
                    </button>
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

function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-theme-blue pt-12">
            <div className="mx-auto max-w-7xl p-5">
                <div className="flex flex-col items-center gap-5">
                    <h2 className="text-center text-lg text-white capitalize md:text-2xl">{trans('landing.takeExperinceHigh')}</h2>
                    <div className="flex flex-wrap items-center justify-center gap-5">
                        <Button variant="outline" className="bg-theme-blue text-white capitalize">
                            {trans('landing.exploreDest')}
                        </Button>
                        <Button className="bg-white px-10 text-black capitalize hover:bg-white">{trans('landing.bookFlight')}</Button>
                    </div>
                </div>

                <div className="mt-5 flex flex-col items-center justify-between gap-3 md:mt-12 md:flex-row">
                    <ul className="mt-4 flex list-inside list-none flex-wrap items-center gap-3">
                        <li>
                            <a href={'#'} className="hover:text-theme text-sm font-normal text-gray-50/70 capitalize">
                                {trans('landing.privacyPolicy')}
                            </a>
                        </li>
                        <li>
                            <a href={'#'} className="hover:text-theme text-sm font-normal text-gray-50/70 capitalize">
                                {trans('landing.termsService')}
                            </a>
                        </li>
                        <li>
                            <a href={'#'} className="hover:text-theme text-sm font-normal text-gray-50/70 capitalize">
                                {trans('landing.career')}
                            </a>
                        </li>
                    </ul>
                    <LanguageSelector />
                </div>

                <div className="mt-5 flex items-center justify-between md:hidden">
                    <a className="flex justify-center rounded bg-white p-1 sm:justify-start" href="/">
                        <img src="/logo.png" alt="Logo" className="h-12 w-auto" />
                    </a>
                    {/* mt-5  */}
                    <FollowSocialMedia />
                </div>
                <hr className="mt-10" />

                <div className="mt-5 flex flex-col p-2 sm:flex-row sm:items-center sm:justify-between">
                    <a className="hidden justify-center rounded bg-white p-1 sm:justify-start md:flex" href="/">
                        <img src="/logo.png" alt="Logo" className="h-12 w-auto" />
                    </a>
                    <p className="flex items-center justify-center gap-1 text-gray-50 md:justify-start">
                        <Copyright width={12} />
                        <span className="text-[9px] md:text-xs">
                            {`${trans('landing.copyrightText')} ${currentYear} ${trans('landing.brandReserved')}`}
                        </span>
                    </p>
                    <FollowSocialMedia className="hidden md:flex" />
                </div>
            </div>
        </footer>
    );
}
