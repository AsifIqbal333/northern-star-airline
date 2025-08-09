import ImageUploader from '@/components/image-uploader';
import InputError from '@/components/input-error';
import SuccessDialog from '@/components/success-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { type BreadcrumbItem } from '@/types';
import { Head, useForm } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Products & Services',
        href: route('vendor.products.index'),
    },
    {
        title: 'Create',
        href: '',
    },
];

type ProductForm = {
    name: string;
    category: string;
    price: string;
    stock: string;
    description: string;
    images: File[];
};

export default function UpsertProduct() {
    const [open, setOpen] = useState(false);
    const { data, setData, post, errors, processing } = useForm<Required<ProductForm>>({
        name: '',
        category: '',
        price: '',
        stock: '',
        description: '',
        images: [] as File[],
    });

    // Handle image changes
    const handleImagesChange = (files: File[]) => {
        setData('images', files);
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
                                <CardTitle className="capitalize">Add a new product / service</CardTitle>
                                <Button type="submit" variant={'theme'} disabled={processing}>
                                    Save Product/Service
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div className="grid w-full gap-2">
                                    <Label htmlFor="name">Product Name</Label>
                                    <Input
                                        id="name"
                                        className="mt-1 block w-full"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        required
                                        autoComplete="name"
                                        placeholder="Product Name"
                                    />

                                    <InputError className="mt-2" message={errors.name} />
                                </div>

                                <div className="grid w-full gap-2">
                                    <Label htmlFor="business_phone">Category</Label>
                                    <Select defaultValue={data.category} onValueChange={(value: string) => setData('category', value)}>
                                        <SelectTrigger className="w-full">
                                            <SelectValue placeholder="Select type" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                <SelectLabel>Categories</SelectLabel>
                                                <SelectItem value="electronics">Electronics</SelectItem>
                                                <SelectItem value="headphones">Headphones</SelectItem>
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>

                                    <InputError className="mt-2" message={errors.category} />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div className="grid w-full gap-2">
                                    <Label htmlFor="price">Price</Label>
                                    <Input
                                        type="number"
                                        id="price"
                                        className="mt-1 block w-full"
                                        value={data.price}
                                        onChange={(e) => setData('price', e.target.value)}
                                        required
                                        placeholder="Price"
                                    />

                                    <InputError className="mt-2" message={errors.price} />
                                </div>

                                <div className="grid w-full gap-2">
                                    <Label htmlFor="stock">Stock Availability</Label>
                                    <Input
                                        type="number"
                                        id="stock"
                                        className="mt-1 block w-full"
                                        value={data.stock}
                                        onChange={(e) => setData('stock', e.target.value)}
                                        required
                                        placeholder="Stock Availability"
                                    />

                                    <InputError className="mt-2" message={errors.stock} />
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="productDescription">Product Description</Label>
                                <Textarea
                                    id="productDescription"
                                    className="mt-1 block w-full resize-none outline-none focus:ring-0"
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    required
                                    autoComplete="name"
                                    placeholder="Product Description"
                                />

                                <InputError className="mt-2" message={errors.description} />
                            </div>

                            <div className="grid w-full gap-2">
                                <Label htmlFor="productDescription">Product Images</Label>
                                <ImageUploader name="images" onChange={handleImagesChange} error={errors.images} initialPreview={[]} />

                                <InputError className="mt-2" message={errors.images} />
                            </div>
                        </CardContent>
                    </Card>
                </form>
            </div>

            <SuccessDialog open={open} onClose={setOpen} title="Product Added Successfully!" />
        </AppLayout>
    );
}
