import ErrorList from '@/components/error-list';
import ImageUploader from '@/components/image-uploader';
import InputError from '@/components/input-error';
import MultilingualTabs from '@/components/multi-lingual-tabs';
import SuccessDialog from '@/components/success-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import AppLayout from '@/layouts/app-layout';
import { carClassTypes, carStatuses } from '@/lib/data';
import { getLaguageName, getTranslationError } from '@/lib/utils';
import { DefaultLanguages, EnumOption, Translation, type BreadcrumbItem } from '@/types';
import { Car } from '@/types/database';
import { Head, useForm } from '@inertiajs/react';
import { Info } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

type CarForm = {
    name: Translation;
    description: Translation;
    number_of_seats: number;
    number_of_bags: number;
    class_type: string;
    ac: boolean;
    recommended: boolean;
    hourly_rate: number;
    status: string;
    images: File[];
    oldImages: string[];
};

export default function UpsertCar({ car }: { car?: Car }) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Rental Cars',
            href: route('admin.cars.index'),
        },
        {
            title: car ? 'Update' : 'Create',
            href: route('admin.cars.create'),
        },
    ];

    const { data, setData, post, errors, processing, reset } = useForm<Required<CarForm>>({
        name: {
            en: car ? car.name.en : '',
            ti: car ? car.name.ti : '',
        },
        description: {
            en: car ? car.description.en : '',
            ti: car ? car.description.ti : '',
        },
        number_of_seats: car ? car.number_of_seats : 0,
        number_of_bags: car ? car.number_of_bags : 0,
        hourly_rate: car ? car.hourly_rate : 0,
        class_type: car ? car.class_type : '',
        status: car ? car.status : '',
        ac: car ? car.ac : false,
        recommended: car ? car.recommended : false,
        images: [] as File[],
        oldImages: car ? car.images : [],
    });

    const [open, setOpen] = useState(false);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        if (car) {
            post(route('admin.cars.update', car.id), {
                preserveScroll: true,
                forceFormData: true,
                onSuccess: () => {
                    reset();
                    setOpen(true);
                },
            });
        } else {
            post(route('admin.cars.store'), {
                preserveScroll: true,
                forceFormData: true,
                onSuccess: () => {
                    reset();
                    setOpen(true);
                },
            });
        }
    };

    // console.log(errors);

    const title = `${car ? 'Update' : 'Add'} Rental Car`;

    // Handle image changes
    const handleImagesChange = (files: File[], oldFiles: string[]) => {
        setData('images', files);
        setData('oldImages', oldFiles);
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={title} />

            {/* flex h-full flex-1 flex-col gap-6  */}
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <form onSubmit={submit} className="space-y-6">
                    <Card className="w-full">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle className="capitalize">{title}</CardTitle>
                                <Button type="submit" variant={'theme'} disabled={processing}>
                                    {car ? 'Update' : 'Save'}
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <ErrorList errors={errors} />
                            <div className="grid w-full gap-2">
                                <Label htmlFor="business_phone">Car Class Type</Label>
                                <Select defaultValue={data.class_type} onValueChange={(value: string) => setData('class_type', value)}>
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            <SelectLabel>Types</SelectLabel>
                                            {carClassTypes.map((item: EnumOption) => (
                                                <SelectItem key={item.value} value={item.value}>
                                                    {item.key}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>

                                <InputError className="mt-2" message={errors.class_type} />
                            </div>

                            <div className="grid w-full gap-2">
                                <div className="space-y-3">
                                    <div className="flex items-center gap-2">
                                        <Label className="text-sm font-medium">Name</Label>
                                        <Tooltip>
                                            <TooltipTrigger>
                                                <Info size={16} className="text-blue-500" />
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <p>Name of car. This will also used as SEO title. Enter a short, catchy title for your car.</p>
                                            </TooltipContent>
                                        </Tooltip>
                                    </div>

                                    <MultilingualTabs
                                        values={data.name}
                                        onChange={(lang: DefaultLanguages, value: string) =>
                                            setData('name', {
                                                ...data.name,
                                                [lang]: value,
                                            })
                                        }
                                        renderContent={(langCode, value, onChange) => (
                                            <>
                                                <Input
                                                    placeholder={`Name in ${getLaguageName(langCode)}`}
                                                    value={value}
                                                    onChange={(e) => onChange(e.target.value)}
                                                    required
                                                    className="w-full"
                                                />
                                                <InputError className="mt-2" message={getTranslationError(errors, 'name', langCode)} />
                                            </>
                                        )}
                                    />
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <div className="flex items-center gap-2">
                                    <Label htmlFor="description">Description</Label>
                                    <Tooltip>
                                        <TooltipTrigger>
                                            <Info size={16} className="text-blue-500" />
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>
                                                Write a clear and keyword-rich description (up to ~160 characters). This helps search engines
                                                understand your place — include important keywords you want to rank for.
                                            </p>
                                        </TooltipContent>
                                    </Tooltip>
                                </div>

                                <MultilingualTabs
                                    values={data.description}
                                    onChange={(lang: DefaultLanguages, value: string) =>
                                        setData('description', {
                                            ...data.description,
                                            [lang]: value,
                                        })
                                    }
                                    renderContent={(langCode, value, onChange) => (
                                        <>
                                            <Textarea
                                                className="mt-1 block w-full resize-none outline-none focus:ring-0"
                                                value={value}
                                                onChange={(e) => onChange(e.target.value)}
                                                required
                                                placeholder={`Description in ${getLaguageName(langCode)}`}
                                            />
                                            <InputError className="mt-2" message={getTranslationError(errors, 'description', langCode)} />
                                        </>
                                    )}
                                />
                            </div>

                            <div className="grid w-full gap-2">
                                <Label className="text-sm font-medium">Hourly Rate</Label>
                                <Input
                                    placeholder="Hourly Rate"
                                    value={data.hourly_rate}
                                    onChange={(e) => setData('hourly_rate', Number(e.target.value))}
                                    required
                                    className="w-full"
                                />
                                <InputError className="mt-2" message={errors.hourly_rate} />
                            </div>

                            <div className="grid w-full gap-2">
                                <Label className="text-sm font-medium">Number of Seats</Label>
                                <Input
                                    placeholder="Number of Seats"
                                    value={data.number_of_seats}
                                    onChange={(e) => setData('number_of_seats', Number(e.target.value))}
                                    required
                                    className="w-full"
                                />
                                <InputError className="mt-2" message={errors.number_of_seats} />
                            </div>

                            <div className="grid w-full gap-2">
                                <Label className="text-sm font-medium">Number of Bags</Label>
                                <Input
                                    placeholder="Number of Bags"
                                    value={data.number_of_bags}
                                    onChange={(e) => setData('number_of_bags', Number(e.target.value))}
                                    required
                                    className="w-full"
                                />
                                <InputError className="mt-2" message={errors.number_of_bags} />
                            </div>

                            <div className="grid w-full gap-2">
                                <Label htmlFor="business_phone">Car Status</Label>
                                <Select defaultValue={data.status} onValueChange={(value: string) => setData('status', value)}>
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select status" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            <SelectLabel>Status</SelectLabel>
                                            {carStatuses.map((item: EnumOption) => (
                                                <SelectItem key={item.value} value={item.value}>
                                                    {item.key}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>

                                <InputError className="mt-2" message={errors.status} />
                            </div>

                            <div className="grid w-full gap-2">
                                <div className="flex items-center gap-3">
                                    <Checkbox id="ac" checked={data.ac} onCheckedChange={(value) => setData('ac', value as boolean)} />
                                    <Label htmlFor="ac">"AC" / "Non-AC"</Label>
                                </div>
                            </div>
                            <div className="grid w-full gap-2">
                                <div className="flex items-center gap-3">
                                    <Checkbox
                                        id="recommended"
                                        checked={data.recommended}
                                        onCheckedChange={(value) => setData('recommended', value as boolean)}
                                    />
                                    <Label htmlFor="recommended">Recommended</Label>
                                </div>
                            </div>
                            <hr />

                            <div className="grid w-full gap-2">
                                <div className="flex items-center gap-2">
                                    <Label htmlFor="carImages">Car Images</Label>
                                    <Tooltip>
                                        <TooltipTrigger>
                                            <Info size={16} className="text-blue-500" />
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>
                                                Upload one or more images that showcase key parts of your car. Use high-quality visuals that support
                                                your uploading.
                                            </p>
                                        </TooltipContent>
                                    </Tooltip>
                                </div>

                                <ImageUploader
                                    name="images"
                                    onChange={handleImagesChange}
                                    error={errors.images}
                                    initialPreview={car ? car.images : []}
                                />

                                <InputError className="mt-2" message={errors.images} />
                            </div>
                            <hr />
                        </CardContent>
                    </Card>
                </form>

                <SuccessDialog
                    open={open}
                    onClose={() => {
                        setOpen(!open);
                        window.location.reload();
                    }}
                    title={`Rental Car ${car ? 'Updated' : 'Added'} Successfully!`}
                />
            </div>
        </AppLayout>
    );
}
