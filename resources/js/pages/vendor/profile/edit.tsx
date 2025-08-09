import OperationalHours from '@/components/dashboard/operational-hours';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Profile Managment',
        href: route('vendor.profile.index'),
    },
    {
        title: 'Edit',
        href: '',
    },
];

type ProfileForm = {
    business_name: string;
    business_description: string;
    phone: string;
    email: string;
    address: string;
    primary_category: string;
    region: string;
};

export default function EditProfile() {
    const { data, setData, post, errors, processing, recentlySuccessful } = useForm<Required<ProfileForm>>({
        business_name: 'Northern handicrafts',
        business_description:
            'Lorem ipsum dolor sit amet consectetur. Viverra molestie bibendum pulvinar quisque tincidunt. Ipsum ut eu viverra cras nulla nulla sit. Pellentesque viverra quis adipiscing arcu feugiat amet. Consequat quis vestibulum faucibus mi. Ipsum magna egestas feugiat pretium netus vivamus tellus. Eget neque elit neque etiam vivamus.',
        phone: '+1 263 236 284',
        email: 'example@mail.com',
        address: '4517 Washington Ave. Manchester, Kentucky 39495',
        primary_category: 'hotels',
        region: 'tigrai',
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        // post(route('profile.update'), {
        //     preserveScroll: true,
        // });
        console.log(data);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Profile Management" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <form onSubmit={submit} className="space-y-6">
                    <Card className="w-full">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>Company Information</CardTitle>
                                <Button type="submit" variant={'theme'} disabled={processing}>
                                    Save Information
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div className="grid w-full gap-2">
                                    <Label htmlFor="business_name">Business Name</Label>
                                    <Input
                                        id="name"
                                        className="mt-1 block w-full"
                                        value={data.business_name}
                                        onChange={(e) => setData('business_name', e.target.value)}
                                        required
                                        autoComplete="name"
                                        placeholder="Business Name"
                                    />

                                    <InputError className="mt-2" message={errors.business_name} />
                                </div>

                                <div className="grid w-full gap-2">
                                    <Label htmlFor="business_phone">Business Phone</Label>
                                    <Input
                                        id="business_phone"
                                        className="mt-1 block w-full"
                                        value={data.phone}
                                        onChange={(e) => setData('phone', e.target.value)}
                                        required
                                        autoComplete="name"
                                        placeholder="Business Phone"
                                    />

                                    <InputError className="mt-2" message={errors.phone} />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div className="grid w-full gap-2">
                                    <Label htmlFor="business_email">Business Email</Label>
                                    <Input
                                        type="email"
                                        id="business_email"
                                        className="mt-1 block w-full"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        required
                                        autoComplete="name"
                                        placeholder="Business Email"
                                    />

                                    <InputError className="mt-2" message={errors.email} />
                                </div>

                                <div className="grid w-full gap-2">
                                    <Label htmlFor="business_address">Business Address</Label>
                                    <Input
                                        id="business_address"
                                        className="mt-1 block w-full"
                                        value={data.address}
                                        onChange={(e) => setData('address', e.target.value)}
                                        required
                                        autoComplete="name"
                                        placeholder="Business Phone"
                                    />

                                    <InputError className="mt-2" message={errors.address} />
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="business_description">Business Description</Label>
                                <Textarea
                                    id="business_description"
                                    className="mt-1 block w-full resize-none outline-none focus:ring-0"
                                    value={data.business_description}
                                    onChange={(e) => setData('business_description', e.target.value)}
                                    required
                                    autoComplete="name"
                                    placeholder="Business Description"
                                />

                                <InputError className="mt-2" message={errors.business_description} />
                            </div>

                            <hr className="my-4" />

                            {/* service categories */}
                            <h3 className="text-base font-semibold capitalize">Service Categories</h3>
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div className="grid w-full gap-2">
                                    <Label htmlFor="business_name">Prefer Category</Label>
                                    <Select
                                        defaultValue={data.primary_category}
                                        onValueChange={(value: string) => setData('primary_category', value)}
                                    >
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Select category" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                <SelectLabel>Categories</SelectLabel>
                                                <SelectItem value="flights">Flights</SelectItem>
                                                <SelectItem value="hotels">Hotels</SelectItem>
                                                <SelectItem value="car_rentals">Car Rentals</SelectItem>
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                    <InputError className="mt-2" message={errors.primary_category} />
                                </div>

                                <div className="grid w-full gap-2">
                                    <Label htmlFor="business_name">Region Sector</Label>
                                    <Select defaultValue={data.region} onValueChange={(value: string) => setData('region', value)}>
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Select region sector" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                <SelectLabel>Regions</SelectLabel>
                                                <SelectItem value="usa">USA</SelectItem>
                                                <SelectItem value="ethopia">Ethopia</SelectItem>
                                                <SelectItem value="tigrai">Tigrai</SelectItem>
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                    <InputError className="mt-2" message={errors.region} />
                                </div>
                            </div>

                            <hr className="my-4" />
                            {/* operating details */}
                            <h3 className="text-base font-semibold capitalize">Operating Details</h3>
                            <OperationalHours />
                        </CardContent>
                    </Card>
                </form>
            </div>
        </AppLayout>
    );
}
