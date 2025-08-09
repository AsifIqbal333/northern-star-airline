import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';
import { trans } from 'laravel-translator';
import { Menu, MoveUpRight, Search, ShoppingCart } from 'lucide-react';
import Logo from '../logo';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

export default function Navbar({ className }: { className?: string }) {
    const menus = [
        {
            href: 'homepage',
            value: trans('website.home'),
        },
        {
            href: 'about-tigari',
            value: trans('website.aboutTigari'),
        },
        {
            href: 'visit-tigari',
            value: trans('website.visitTigari'),
        },
        {
            href: 'booking',
            value: trans('website.booking'),
        },
        {
            href: 'shop-tigari',
            value: trans('website.shopTigari'),
        },
        {
            href: 'wakamiles',
            value: trans('website.wakamiles'),
        },
        {
            href: 'corporate',
            value: trans('website.corporate'),
        },
        {
            href: 'support',
            value: trans('website.support'),
        },
    ];

    const mobileSubMenus = [
        {
            href: 'flights',
            value: trans('website.flights'),
        },
        {
            href: 'car-rentals',
            value: trans('website.carRentals'),
        },
        {
            href: 'hotels',
            value: trans('website.hotels'),
        },
        {
            href: 'tours',
            value: trans('website.tours'),
        },
    ];

    return (
        <nav className={cn('absolute top-0 left-0 z-50 w-full px-4 py-4', className)}>
            <div className="container mx-auto flex max-w-7xl items-center justify-between">
                {/* Logo & Brand */}
                <div className="flex items-center gap-3 space-x-2">
                    <Logo />
                    {/* Desktop Nav Links */}
                    <div className="hidden space-x-6 lg:flex">
                        {menus.map((item) => (
                            <Link
                                key={item.href}
                                href={route(item.href)}
                                className={cn('text-white transition hover:text-gray-200', route().current(`${item.href}`) && 'text-theme')}
                            >
                                {item.value}
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Desktop Login Button */}
                <div className="hidden lg:block">
                    <div className="flex items-center gap-4">
                        {/* <span className="cursor-pointer text-white">
                            <Search size={20} />
                        </span> */}
                        <Link href={route('shop-tigari.cart')} className="cursor-pointer text-white">
                            <ShoppingCart size={20} />
                        </Link>
                        <Link href={route('login')}>
                            <Button variant="theme">Login</Button>
                        </Link>
                    </div>
                </div>

                {/* Mobile Menu Toggle + Mobile Dropdown Menu */}
                <Sheet>
                    <SheetTrigger asChild>
                        <Menu size={24} className="text-white lg:hidden" />
                    </SheetTrigger>

                    <SheetContent side={'left'}>
                        <SheetHeader className="hidden">
                            <SheetTitle>Mobile Menu</SheetTitle>
                            <SheetDescription>Here is mobile menus in sheet</SheetDescription>
                        </SheetHeader>
                        <div className="px-2">
                            <div className="border-b pt-2 pb-2">
                                <Logo className="h-10" />
                            </div>
                            <div className="mt-2 flex items-center gap-1 rounded-md bg-gray-100 px-2">
                                <Search size={20} className="text-theme-gray" />
                                <Input
                                    placeholder="Search"
                                    className="border-0 shadow-none outline-none focus:ring-0 focus-visible:ring-0"
                                    autoFocus={false}
                                />
                            </div>
                            <div className="border-b pb-2">
                                {menus.map((item) => (
                                    <Link key={item.href} href={route(item.href)} className="block py-2 font-medium transition hover:text-gray-200">
                                        {item.value}
                                    </Link>
                                ))}
                            </div>

                            {mobileSubMenus.map((item) => (
                                <Link
                                    key={item.href}
                                    href={route(item.href)}
                                    className="text-theme flex items-center gap-1 py-2 text-sm font-medium transition"
                                >
                                    <span>{item.value}</span>
                                    <MoveUpRight size={16} className="text-theme" />
                                </Link>
                            ))}
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </nav>
    );
}
