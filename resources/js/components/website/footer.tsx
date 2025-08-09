import Logo from '@/components/logo';
import { Button } from '@/components/ui/button';
import { Link } from '@inertiajs/react';
import { trans } from 'laravel-translator';
import { Copyright } from 'lucide-react';
import FollowSocialMedia from './follow-social-media';
import PlanTrip from './plan-tripe';

export default function Footer({ showPlanTrip }: { showPlanTrip: boolean }) {
    const currentYear = new Date().getFullYear();
    const menus = [
        {
            title: trans('website.navigation'),
            links: [
                { text: trans('website.home'), href: '/' },
                { text: trans('website.aboutUs'), href: '/about-us' },
                { text: trans('website.whatWeDo'), href: '/' },
                { text: trans('website.toThePowerOf10'), href: '/' },
                { text: trans('website.donate'), href: '/' },
            ],
        },
        {
            title: trans('website.whatWeDo'),
            links: [
                { text: trans('website.encourageTesting'), href: '/' },
                { text: trans('website.strengtheningAdvocacy'), href: '/' },
                { text: trans('website.sharingInformation'), href: '/' },
                { text: trans('website.buildingLeadership'), href: '/' },
                { text: trans('website.engagingWithGlobalFunds'), href: '/' },
                { text: trans('website.sharingALight'), href: '/' },
            ],
        },
        {
            title: trans('website.legal'),
            links: [
                { text: trans('website.generalInfo'), href: '/' },
                { text: trans('website.privacyPolicy'), href: '/' },
                { text: trans('website.termsOfServices'), href: '/' },
            ],
        },
        {
            title: trans('website.talkToUs'),
            links: [
                { text: 'support@ercom.com', href: '/' },
                { text: '+66 2399 1145', href: '/' },
            ],
        },
    ];

    return (
        <>
            {showPlanTrip && <PlanTrip />}
            <footer className="bg-theme-blue pt-12">
                <div className="mx-auto max-w-7xl p-5">
                    <div className="flex flex-col items-center gap-5">
                        <h2 className="text-center text-lg text-white capitalize md:text-2xl">{trans('website.takeYourTravel')}</h2>
                        <div className="flex flex-wrap items-center justify-center gap-5">
                            <Button variant="outline" className="bg-theme-blue text-white capitalize">
                                {trans('website.exploreDestinations')}
                            </Button>
                            <Button className="bg-white px-10 text-black capitalize hover:bg-white">{trans('website.bookAFlight')}</Button>
                        </div>
                    </div>
                    {/*  flex flex-wrap justify-between */}
                    <div className="mt-12 grid grid-cols-2 gap-5 pb-5 md:grid-cols-4">
                        {menus.map((menu) => (
                            <div key={menu.title}>
                                <div className="space-y-2">
                                    <h6 className="text-base font-medium text-white capitalize">{menu.title}</h6>
                                    <ul className="mt-4 list-inside list-none space-y-2">
                                        {menu.links.map((link) => (
                                            <li key={link.text}>
                                                <Link href={link.href} className="hover:text-theme text-sm font-normal text-gray-50/70 capitalize">
                                                    {link.text}
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-5 flex items-center justify-between md:hidden">
                        <div className="flex w-auto justify-center rounded bg-white p-1 sm:justify-start">
                            <Logo />
                        </div>
                        <FollowSocialMedia />
                    </div>
                    <hr className="mt-10" />

                    <div className="mt-5 flex flex-col p-2 sm:flex-row sm:items-center sm:justify-between">
                        <div className="hidden justify-center rounded bg-white p-1 sm:justify-start md:flex">
                            <Logo />
                        </div>
                        <p className="flex items-center justify-center gap-1 text-gray-50 md:justify-start">
                            <Copyright size={12} />
                            <span className="text-[9px] md:text-xs">
                                {trans('landing.copyrightText')} {currentYear} {trans('landing.brandReserved')}
                            </span>
                        </p>
                        <FollowSocialMedia className="hidden md:flex" />
                    </div>
                </div>
            </footer>
        </>
    );
}
