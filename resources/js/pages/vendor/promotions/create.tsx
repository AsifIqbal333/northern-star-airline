import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Promotions',
        href: route('vendor.products.index'),
    },
    {
        title: 'Create',
        href: '',
    },
];

type PromotionForm = {
    name: string;
    type: string;
    startDate: string;
    endDate: string;
    discountAmount: string;
};

export default function CreatePromotion() {
    const { data, setData, post, errors, processing } = useForm<Required<PromotionForm>>({
        name: '',
        type: '',
        startDate: '',
        endDate: '',
        discountAmount: '',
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
            <Head title="Promotions" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <form onSubmit={submit} className="space-y-6">
                    <Card className="w-full">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>Create Promotion</CardTitle>
                                <Button type="submit" variant={'theme'} disabled={processing}>
                                    Save Promotion
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div className="grid w-full gap-2">
                                    <Label htmlFor="name">Promotion Name</Label>
                                    <Input
                                        id="name"
                                        className="mt-1 block w-full"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        required
                                        autoComplete="name"
                                        placeholder="Promotion Name"
                                    />

                                    <InputError className="mt-2" message={errors.name} />
                                </div>

                                <div className="grid w-full gap-2">
                                    <Label htmlFor="business_phone">Promotion Type</Label>
                                    <Select defaultValue={data.type} onValueChange={(value: string) => setData('type', value)}>
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Select type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                <SelectLabel>Types</SelectLabel>
                                                <SelectItem value="percentage off">Percentage Off</SelectItem>
                                                <SelectItem value="buy x, get y free">Buy X, Get Y Free</SelectItem>
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>

                                    <InputError className="mt-2" message={errors.type} />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div className="grid w-full gap-2">
                                    <Label htmlFor="startDate">Start Data</Label>
                                    <Input
                                        type="date"
                                        id="startDate"
                                        className="mt-1 block w-full"
                                        value={data.startDate}
                                        onChange={(e) => setData('startDate', e.target.value)}
                                        required
                                        placeholder="Start Data"
                                    />

                                    <InputError className="mt-2" message={errors.startDate} />
                                </div>

                                <div className="grid w-full gap-2">
                                    <Label htmlFor="endDate">End Data</Label>
                                    <Input
                                        type="date"
                                        id="endDate"
                                        className="mt-1 block w-full"
                                        value={data.endDate}
                                        onChange={(e) => setData('endDate', e.target.value)}
                                        required
                                        placeholder="End Data"
                                    />

                                    <InputError className="mt-2" message={errors.endDate} />
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="discountAmount">Discount Amount</Label>
                                <Input
                                    id="discountAmount"
                                    className="mt-1 block w-full"
                                    value={data.discountAmount}
                                    onChange={(e) => setData('discountAmount', e.target.value)}
                                    required
                                    placeholder="Discount Amount"
                                />

                                <InputError className="mt-2" message={errors.discountAmount} />
                            </div>
                        </CardContent>
                    </Card>
                </form>
            </div>
        </AppLayout>
    );
}
