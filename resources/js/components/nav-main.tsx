import { SidebarGroup, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { type NavItem } from '@/types';
import { Link } from '@inertiajs/react';
import Logout from './logout';

export function NavMain({ items = [] }: { items: NavItem[] }) {
    return (
        <SidebarGroup className="mt-10 px-2 py-0">
            <SidebarMenu className="space-y-2">
                {items.map((item) => {
                    const activeRoute = item.href.split('.');

                    const isActive = route().current(`${activeRoute.length > 2 ? activeRoute.slice(0, -1).join('.') : activeRoute.join('.')}*`);

                    return (
                        <SidebarMenuItem key={item.title}>
                            <SidebarMenuButton asChild isActive={isActive} tooltip={{ children: item.title }} size={'md'}>
                                <Link href={route(item.href)} prefetch className="text-white">
                                    {item.icon && <item.icon />}
                                    <span>{item.title}</span>
                                </Link>
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    );
                })}
                <SidebarMenuItem>
                    <SidebarMenuButton asChild tooltip={{ children: 'Logout' }} size={'md'}>
                        {/* <Link href="#" className="text-white">
                            <LogoutSVG />
                            <span>Logout</span>
                        </Link> */}
                        <Logout />
                    </SidebarMenuButton>
                </SidebarMenuItem>
            </SidebarMenu>
        </SidebarGroup>
    );
}
