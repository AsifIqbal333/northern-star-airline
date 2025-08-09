import ErrorList from '@/components/error-list';
import InputError from '@/components/input-error';
import MultilingualTabs from '@/components/multi-lingual-tabs';
import SuccessDialog from '@/components/success-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import AppLayout from '@/layouts/app-layout';
import { getLaguageName, getTranslationError } from '@/lib/utils';
import { DefaultLanguages, SharedData, Translation, type BreadcrumbItem } from '@/types';
import { ProductCategory } from '@/types/database';
import { Head, useForm, usePage } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';

type CategoryForm = {
    name: Translation;
};

interface PageProps extends SharedData {
    category?: ProductCategory;
}

export default function UpsertCategory() {
    const { category } = usePage<PageProps>().props;

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Products & Services',
            href: route('admin.products.index'),
        },
        {
            title: 'Categories',
            href: route('admin.products.index'),
        },
        {
            title: category ? 'Update' : 'Create',
            href: '',
        },
    ];
    const [open, setOpen] = useState(false);
    const { data, setData, post, reset, errors, processing } = useForm<Required<CategoryForm>>({
        name: {
            en: category ? category.name.en : '',
            ti: category ? category.name.ti : '',
        },
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        const action = category ? route('admin.products.categories.update', category.id) : route('admin.products.categories.store');

        post(action, {
            preserveScroll: true,
            onSuccess: () => {
                reset();
                setOpen(true);
            },
        });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Product Categories" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <form onSubmit={submit} className="space-y-6">
                    <Card className="w-full">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle>{category ? 'Update' : 'Create'} Category</CardTitle>
                                <Button type="submit" variant={'theme'} disabled={processing}>
                                    {category ? 'Update' : 'Save'} Category
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <ErrorList errors={errors} />
                            <div className="grid w-full gap-2">
                                <div className="space-y-3">
                                    <Label className="text-sm font-medium">Name</Label>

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
                        </CardContent>
                    </Card>
                </form>
                <SuccessDialog
                    open={open}
                    onClose={() => {
                        setOpen((state) => !state);
                        if (category) {
                            window.location.reload();
                        }
                    }}
                    title={`Product Category ${category ? 'Updated' : 'Added'} Successfully!`}
                />
            </div>
        </AppLayout>
    );
}
