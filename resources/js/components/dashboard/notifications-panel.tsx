import { Avatar } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { Notification } from '@/types/global';
import { Link } from '@inertiajs/react';

interface PageProps {
    notifications: Notification[];
    viewAllLink: string;
    className?: string;
}

export default function NotificationsPanel(props: PageProps) {
    return (
        <Card className={cn('mx-auto w-full rounded-lg bg-white shadow-sm', props.className)}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div>
                    <CardTitle className="text-theme-gray mb-2 text-lg font-semibold md:text-xl">Recent Notifications</CardTitle>
                    <p className="text-sm text-gray-500">Latest updates on bookings, reviews, and inquiries.</p>
                </div>
                <Link href={props.viewAllLink} className="text-theme font-semibold">
                    View all
                </Link>
            </CardHeader>
            <CardContent className="">
                <div className="space-y-5">
                    {props.notifications.map((notification) => (
                        <NotificationCard key={notification.id} notification={notification} />
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}

function NotificationCard({ notification }: { notification: Notification }) {
    return (
        <div className="bg-theme-gray-light flex items-center gap-4 rounded-lg p-2">
            <Avatar className="h-10 w-10 rounded-md">
                {notification.avatarSrc ? (
                    <img src={notification.avatarSrc} alt={notification.name} />
                ) : (
                    <div className="h-full w-full bg-gray-300" />
                )}
            </Avatar>
            <div className="flex-1 space-y-1">
                <p className="text-sm font-medium">
                    <span className="font-semibold">{notification.name}</span> {notification.action}
                </p>
                <p className="text-xs text-gray-500">
                    {notification.date} | {notification.time}
                </p>
            </div>
        </div>
    );
}
