import DateTimePicker from '@/components/datetime-picker';
import ErrorList from '@/components/error-list';
import InputError from '@/components/input-error';
import MultilingualTabs from '@/components/multi-lingual-tabs';
import SuccessDialog from '@/components/success-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { AMOUNT } from '@/constants/promotion-types';
import AppLayout from '@/layouts/app-layout';
import { promotionsTypes } from '@/lib/data';
import { getLaguageName, getTranslationError } from '@/lib/utils';
import { DefaultLanguages, SharedData, Translation, type BreadcrumbItem } from '@/types';
import { Promotion } from '@/types/database';
import { Head, useForm, usePage } from '@inertiajs/react';
import { Info } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

type PromotionForm = {
    name: Translation;
    description: Translation;
    type: string;
    startDate: Date | null;
    endDate: Date | null;
    value: number;
};

interface PageProps extends SharedData {
    promotion?: Promotion;
}

export default function CreatePromotion() {
    const { promotion } = usePage<PageProps>().props;

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Products & Services',
            href: route('admin.products.index'),
        },
        {
            title: 'Promotions',
            href: route('admin.products.index'),
        },
        {
            title: promotion ? 'Update' : 'Create',
            href: '',
        },
    ];
    const [open, setOpen] = useState(false);
    const { data, setData, post, patch, reset, errors, processing } = useForm<Required<PromotionForm>>({
        name: {
            en: promotion ? promotion.name.en : '',
            ti: promotion ? promotion.name.ti : '',
        },
        description: {
            en: promotion ? promotion.description.en : '',
            ti: promotion ? promotion.description.ti : '',
        },
        type: promotion ? promotion.type : '',
        startDate: promotion ? promotion.start_date : null,
        endDate: promotion ? promotion.end_date : null,
        value: promotion ? promotion.value : 0,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        if (promotion) {
            patch(route('admin.promotions.update', promotion.id), {
                preserveScroll: true,
                onSuccess: () => {
                    reset();
                    setOpen(true);
                },
            });
        } else {
            post(route('admin.promotions.store'), {
                preserveScroll: true,
                onSuccess: () => {
                    reset();
                    setOpen(true);
                },
            });
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Promotions" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <form onSubmit={submit} className="space-y-6">
                    <Card className="w-full">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>{promotion ? 'Update' : 'Create'} Promotion</CardTitle>
                                <Button type="submit" variant={'theme'} disabled={processing}>
                                    {promotion ? 'Update' : 'Save'} Promotion
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <ErrorList errors={errors} />
                            <div className="grid w-full gap-2">
                                <Label htmlFor="business_phone">Promotion Type</Label>
                                <Select defaultValue={data.type} onValueChange={(value: string) => setData('type', value)}>
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            <SelectLabel>Types</SelectLabel>
                                            {promotionsTypes.map((item) => (
                                                <SelectItem key={item.value} value={item.value}>
                                                    {item.label}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>

                                <InputError className="mt-2" message={errors.type} />
                            </div>
                            <div className="space-y-3">
                                <div className="flex items-center gap-2">
                                    <Label className="text-sm font-medium">Promotion Name</Label>
                                    <Tooltip>
                                        <TooltipTrigger>
                                            <Info size={16} className="text-blue-500" />
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>Name of promotion. If type is coupon then it will be the name/code of the coupon.</p>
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
                            <div className="space-y-3">
                                <Label className="text-sm font-medium">Promotion Description</Label>
                                <MultilingualTabs
                                    values={data.description}
                                    onChange={(lang: DefaultLanguages, value: string) =>
                                        setData('description', {
                                            ...data.description,
                                            [lang]: value,
                                        })
                                    }
                                    renderContent={(langCode, value, onChange) => (
                                        <Textarea
                                            placeholder={`Small description in ${getLaguageName(langCode)}`}
                                            value={value}
                                            onChange={(e) => onChange(e.target.value)}
                                            className="resize-vertical min-h-[100px] w-full"
                                        />
                                    )}
                                />
                            </div>
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <div className="grid w-full gap-2">
                                    <Label htmlFor="startDate">Start Data</Label>
                                    <DateTimePicker
                                        value={data.startDate}
                                        onChange={(date) => setData('startDate', date)}
                                        placeholder="Select date and time"
                                    />

                                    <InputError className="mt-2" message={errors.startDate} />
                                </div>

                                <div className="grid w-full gap-2">
                                    <Label htmlFor="endDate">End Data</Label>
                                    <DateTimePicker
                                        value={data.endDate}
                                        onChange={(date) => setData('endDate', date)}
                                        placeholder="Select date and time"
                                    />

                                    <InputError className="mt-2" message={errors.endDate} />
                                </div>
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="discountAmount">{data.type !== AMOUNT ? 'Percentage Off' : 'Discount Amount'}</Label>
                                <Input
                                    id="discountAmount"
                                    className="mt-1 block w-full"
                                    value={data.value}
                                    onChange={(e) => setData('value', Number(e.target.value))}
                                    required
                                    placeholder="Discount Amount"
                                />

                                <InputError className="mt-2" message={errors.value} />
                            </div>
                        </CardContent>
                    </Card>
                </form>
                <SuccessDialog
                    open={open}
                    onClose={() => {
                        setOpen((state) => !state);
                        window.location.reload();
                    }}
                    title={`Promotion ${promotion ? 'Updated' : 'Added'} Successfully!`}
                />
            </div>
        </AppLayout>
    );
}
