import { NavMain } from '@/components/nav-main';
import { Sidebar, SidebarContent, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { ADMIN, CORPORATE, VENDOR } from '@/constants/role';
import { type NavItem, type SharedData } from '@/types';
import { usePage } from '@inertiajs/react';
import AppLogo from './app-logo';
// import { AnalyticsSVG, CalendarSVG, CustomerChatSVG, CustomerSupportSVG, DashboardSVG, FinanceSVG, ProductServiceSVG, ProfileSVG } from './svgs';
import { Car, CarFront, File, LandPlot, Rss } from 'lucide-react';
import { AnalyticsSVG, CalendarSVG, CustomerSupportSVG, DashboardSVG, FinanceSVG, ProductServiceSVG, ProfileSVG } from './svgs';

export function AppSidebar() {
    const { auth } = usePage<SharedData>().props;
    let mainNavItems: NavItem[] = [];

    if (auth.user.role_id == ADMIN) {
        mainNavItems = [
            {
                title: 'Dashboard',
                href: 'admin.dashboard',
                icon: DashboardSVG,
            },
            {
                title: 'Places',
                href: 'admin.places.index',
                icon: LandPlot,
            },
            {
                title: 'Products & Services',
                href: 'admin.products.index',
                icon: ProductServiceSVG,
            },
            {
                title: 'Orders',
                href: 'admin.orders.index',
                icon: ProductServiceSVG,
            },
            {
                title: 'Rental Cars',
                href: 'admin.cars.index',
                icon: Car,
            },
            {
                title: 'Rental Requests',
                href: 'admin.rental-requests.index',
                icon: Car,
            },
            {
                title: 'Rentals Management',
                href: 'admin.rentals.index',
                icon: CarFront,
            },
            {
                title: 'Bookings',
                href: 'admin.bookings.index',
                icon: CalendarSVG,
            },
            {
                title: 'Articles',
                href: 'admin.articles.index',
                icon: Rss,
            },
            {
                title: 'Documents',
                href: 'admin.documents.index',
                icon: File,
            },
            {
                title: 'User Management',
                href: 'admin.users.index',
                icon: ProfileSVG,
            },
            // {
            //     title: 'Vendor Management',
            //     href: 'admin.vendors.index',
            //     icon: ProductServiceSVG,
            // },
            {
                title: 'Finances',
                href: 'admin.finances.index',
                icon: FinanceSVG,
            },

            {
                title: 'Analytics & Reporting',
                href: 'admin.analytics.index',
                icon: AnalyticsSVG,
            },
            {
                title: 'Support',
                href: 'admin.supports.index',
                icon: CustomerSupportSVG,
            },
            {
                title: 'My Account',
                href: 'profile.edit',
                icon: ProfileSVG,
            },
        ];
    } else if (auth.user.role_id == VENDOR) {
        mainNavItems = [
            {
                title: 'Dashboard',
                href: 'vendor.dashboard',
                icon: DashboardSVG,
            },
            {
                title: 'Profile Management',
                href: 'vendor.profile.index',
                icon: ProfileSVG,
            },
            {
                title: 'Products & Services',
                href: 'vendor.products.index',
                icon: ProductServiceSVG,
            },
            {
                title: 'Bookings',
                href: 'vendor.bookings.index',
                icon: CalendarSVG,
            },
            {
                title: 'Finances',
                href: 'vendor.finances.index',
                icon: FinanceSVG,
            },
            {
                title: 'Analytics & Reporting',
                href: 'vendor.analytics.index',
                icon: AnalyticsSVG,
            },
            // {
            //     title: 'Customer Interaction',
            //     href: '/customer-interaction',
            //     icon: CustomerChatSVG,
            // },
            {
                title: 'Support',
                href: 'vendor.supports.index',
                icon: CustomerSupportSVG,
            },
            {
                title: 'My Account',
                href: 'profile.edit',
                icon: ProfileSVG,
            },
        ];
    } else if (auth.user.role_id == CORPORATE) {
        mainNavItems = [
            {
                title: 'Dashboard',
                href: 'corporate.dashboard',
                icon: DashboardSVG,
            },
            {
                title: 'Board Members',
                href: 'corporate.board-members.index',
                icon: ProfileSVG,
            },
            {
                title: 'Investor Relations',
                href: 'corporate.investor-relations',
                icon: ProductServiceSVG,
            },
            {
                title: 'News & Events',
                href: 'corporate.news-events',
                icon: CalendarSVG,
            },
            {
                title: 'Support',
                href: 'corporate.supports.index',
                icon: CustomerSupportSVG,
            },
        ];
    }

    return (
        <Sidebar collapsible="icon" variant="inset" className="bg-theme-blue">
            <SidebarHeader className="bg-theme-blue">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <AppLogo />
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent className="bg-theme-blue scrollbar-hide">
                <NavMain items={mainNavItems} />
            </SidebarContent>

            {/* <SidebarFooter className="bg-theme-blue">
                <NavUser />
            </SidebarFooter> */}
        </Sidebar>
    );
}
