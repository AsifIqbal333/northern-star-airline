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
import AppLayout from '@/layouts/app-layout';
import { documentTypes } from '@/lib/data';
import { getLaguageName, getTranslationError } from '@/lib/utils';
import { DefaultLanguages, Translation, type BreadcrumbItem } from '@/types';
import { Document } from '@/types/database';
import { Head, useForm } from '@inertiajs/react';
import { Download, Info } from 'lucide-react';
import { FormEventHandler, useState } from 'react';

type DocumentForm = {
    type: string;
    title: Translation;
    description: Translation;
    document: File | null;
};

export default function UpsertDocument({ document }: { document?: Document }) {
    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Documents',
            href: route('admin.documents.index'),
        },
        {
            title: document ? 'Update' : 'Create',
            href: route('admin.documents.create'),
        },
    ];

    const { data, setData, post, errors, processing, reset } = useForm<Required<DocumentForm>>({
        type: document ? document.type : '',
        title: {
            en: document ? document.title.en : '',
            ti: document ? document.title.ti : '',
        },
        description: {
            en: document ? document.description.en : '',
            ti: document ? document.description.ti : '',
        },
        document: null,
    });

    const [open, setOpen] = useState(false);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        if (document) {
            post(route('admin.documents.update', document.id), {
                preserveScroll: true,
                forceFormData: true,
                onSuccess: () => {
                    reset();
                    setOpen(true);
                },
            });
        } else {
            post(route('admin.documents.store'), {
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

    const title = `${document ? 'Update' : 'Add'} Document`;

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
                                    {document ? 'Update' : 'Save'} Document
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <ErrorList errors={errors} />
                            <div className="grid w-full gap-2">
                                <Label htmlFor="business_phone">Type</Label>
                                <Select
                                    defaultValue={data.type}
                                    onValueChange={(value: string) => {
                                        // const type = documentTypes.find((item) => item.en === value) as FAQType;
                                        // setData('type', { ...data.type, en: value, ti: type.ti });
                                        setData('type', value);
                                    }}
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            <SelectLabel>Types</SelectLabel>
                                            {documentTypes.map((item) => (
                                                <SelectItem key={item.en} value={item.value}>
                                                    {item.en}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>

                                <InputError className="mt-2" message={errors.type} />
                            </div>

                            <div className="grid w-full gap-2">
                                <div className="space-y-3">
                                    <div className="flex items-center gap-2">
                                        <Label className="text-sm font-medium">Title</Label>
                                        <Tooltip>
                                            <TooltipTrigger>
                                                <Info size={16} className="text-blue-500" />
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <p>
                                                    Name of document. This will also used as SEO title. Enter a short, catchy title for your document.
                                                    This is what users will see first, so make it engaging and relevant to the content.
                                                </p>
                                            </TooltipContent>
                                        </Tooltip>
                                    </div>

                                    <MultilingualTabs
                                        values={data.title}
                                        onChange={(lang: DefaultLanguages, value: string) =>
                                            setData('title', {
                                                ...data.title,
                                                [lang]: value,
                                            })
                                        }
                                        renderContent={(langCode, value, onChange) => (
                                            <>
                                                <Input
                                                    placeholder={`Title in ${getLaguageName(langCode)}`}
                                                    value={value}
                                                    onChange={(e) => onChange(e.target.value)}
                                                    required
                                                    className="w-full"
                                                />
                                                <InputError className="mt-2" message={getTranslationError(errors, 'title', langCode)} />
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
                                                (Optional): Write a brief summary or teaser of the document. This will appear in listings and
                                                previews. Keep it engaging to encourage clicks.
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
                                <div className="flex items-center gap-2">
                                    <Label htmlFor="document">Document</Label>
                                    <Tooltip>
                                        <TooltipTrigger>
                                            <Info size={16} className="text-blue-500" />
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>Upload a downlaodable document for user to downlaod</p>
                                        </TooltipContent>
                                    </Tooltip>
                                </div>

                                <Input
                                    id="document"
                                    type="file"
                                    className="mt-1 block w-full"
                                    // @ts-expect-error file-will-always-there
                                    onChange={(e) => setData('document', e.target.files[0])}
                                    required={!document}
                                />
                                {document && <small className="text-blue-500">Leave it blank if you want old document.</small>}
                                <InputError className="mt-2" message={errors.document} />
                                {document && (
                                    <a href={document.file} className="" download title="Downlaod">
                                        <Download size={30} className="text-blue-500" />
                                    </a>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                </form>

                <SuccessDialog
                    open={open}
                    onClose={() => {
                        setOpen(!open);
                        window.location.reload();
                    }}
                    title={`Document ${document ? 'Updated' : 'Added'} Successfully!`}
                />
            </div>
        </AppLayout>
    );
}
