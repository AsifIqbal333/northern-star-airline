import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { cn } from '@/lib/utils';
import { type BreadcrumbItem } from '@/types';
import { Head, Link } from '@inertiajs/react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Profile Managment',
        href: route('vendor.profile.index'),
    },
];

export default function Profile() {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Profile Managment" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <Card>
                    <CardHeader>
                        <div className="flex items-center justify-between">
                            <CardTitle>Company Information</CardTitle>
                            <Link href={route('vendor.profile.edit')}>
                                <Button variant={'theme'}>Edit Information</Button>
                            </Link>
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-4">
                            <HeadingDescription heading="Business name" description="Northern handicrafts" />
                            <HeadingDescription
                                heading="Description"
                                description="Lorem ipsum dolor sit amet consectetur. Viverra molestie bibendum pulvinar quisque tincidunt. Ipsum ut eu viverra cras nulla nulla sit. Pellentesque viverra quis adipiscing arcu feugiat amet. Consequat quis vestibulum faucibus mi. Ipsum magna egestas feugiat pretium netus vivamus tellus. Eget neque elit neque etiam vivamus."
                            />
                            <HeadingDescription heading="phone" description="+1 263 236 284" />
                            <HeadingDescription heading="email" description="example@mail.com" />
                            <HeadingDescription heading="physical address" description="4517 Washington Ave. Manchester, Kentucky 39495" />
                        </div>
                        <hr className="my-4" />
                        <h3 className="text-base font-semibold capitalize">Service Categories</h3>
                        <div className="space-y-4">
                            <HeadingDescription heading="primary category" description="Hotel" />
                            <HeadingDescription heading="region sector" description="Tigrai" />
                        </div>
                        <hr className="my-4" />
                        <h3 className="text-base font-semibold capitalize">Operating Details</h3>
                        <div className="mt-2 space-y-1">
                            <HeadingDescription heading="working hours" description="MON - 9AM - 5PM" />
                            <HeadingDescription description="TUE - 9AM - 5PM" />
                            <HeadingDescription description="WED - 9AM - 5PM" />
                            <HeadingDescription description="THU - 9AM - 5PM" />
                            <HeadingDescription description="FRI - 9AM - 5PM" />
                            <HeadingDescription description="SUT - 9AM - 5PM" />
                            <HeadingDescription description="SUN - Off" />
                        </div>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    );
}

function HeadingDescription({ heading, description, className }: { heading?: string; description: string; className?: string }) {
    return (
        <div className={cn('space-y-1', className)}>
            {heading && <h3 className="text-theme-gray text-base font-medium capitalize">{heading}</h3>}
            <p className="text-sm text-gray-500">{description}</p>
        </div>
    );
}
