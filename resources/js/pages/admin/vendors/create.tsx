import ImageUploader from '@/components/image-uploader';
import InputError from '@/components/input-error';
import SuccessDialog from '@/components/success-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { userRoles } from '@/lib/data';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'User Managment',
        href: route('admin.users.index'),
    },
    {
        title: 'Create',
        href: '',
    },
];

type User = {
    name: string;
    role: string;
    email: string;
    phone: string;
    avatar: File | null;
};

export default function UpsertProduct() {
    const [open, setOpen] = useState(false);
    const { data, setData, post, errors, processing } = useForm<Required<User>>({
        name: '',
        role: '',
        email: '',
        phone: '',
        avatar: null,
    });

    // Handle image changes
    const handleImagesChange = (files: File[]) => {
        console.log(files);

        setData('avatar', files[0]);
    };

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        // post(route('profile.update'), {
        //     preserveScroll: true,
        //     forceFormData: true, // Needed for file uploads
        // });
        setOpen(true);
        console.log(data);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Products & Services" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <form onSubmit={submit} className="space-y-6">
                    <Card className="w-full">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle className="capitalize">Add a new user</CardTitle>
                                <Button type="submit" variant={'theme'} disabled={processing}>
                                    Save User
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div className="grid w-full gap-2">
                                    <Label htmlFor="name">User Name</Label>
                                    <Input
                                        id="name"
                                        className="mt-1 block w-full"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        required
                                        autoComplete="name"
                                        placeholder="User Name"
                                    />

                                    <InputError className="mt-2" message={errors.name} />
                                </div>

                                <div className="grid w-full gap-2">
                                    <Label htmlFor="role">Role</Label>
                                    <Select defaultValue={data.role} onValueChange={(value: string) => setData('role', value)}>
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Select role" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                <SelectLabel>Roles</SelectLabel>
                                                {userRoles.map((item) => (
                                                    <SelectItem key={item.value} value={String(item.value)}>
                                                        {item.label}
                                                    </SelectItem>
                                                ))}
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>

                                    <InputError className="mt-2" message={errors.role} />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div className="grid w-full gap-2">
                                    <Label htmlFor="email">Email Address</Label>
                                    <Input
                                        type="email"
                                        id="email"
                                        className="mt-1 block w-full"
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        required
                                        placeholder="Email Address"
                                    />

                                    <InputError className="mt-2" message={errors.email} />
                                </div>

                                <div className="grid w-full gap-2">
                                    <Label htmlFor="phone">Phone</Label>
                                    <Input
                                        type="text"
                                        id="phone"
                                        className="mt-1 block w-full"
                                        value={data.phone}
                                        onChange={(e) => setData('phone', e.target.value)}
                                        required
                                        placeholder="Phone Number"
                                    />

                                    <InputError className="mt-2" message={errors.phone} />
                                </div>
                            </div>

                            <div className="grid w-full gap-2">
                                <Label htmlFor="avatar">Avatar</Label>
                                <ImageUploader
                                    name="avatar"
                                    onChange={handleImagesChange}
                                    error={errors.avatar}
                                    initialPreview={[]}
                                    multiple={false}
                                />

                                <InputError className="mt-2" message={errors.avatar} />
                            </div>
                        </CardContent>
                    </Card>
                </form>
            </div>

            <SuccessDialog open={open} onClose={setOpen} title="User Added Successfully!" />
        </AppLayout>
    );
}
