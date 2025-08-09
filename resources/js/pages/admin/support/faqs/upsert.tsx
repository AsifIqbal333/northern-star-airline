import InputError from '@/components/input-error';
import SuccessDialog from '@/components/success-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import AppLayout from '@/layouts/app-layout';
import { faqTypes } from '@/lib/data';
import { getTranslationError } from '@/lib/utils';
import { SharedData, Translation, type BreadcrumbItem } from '@/types';
import { FAQType } from '@/types/global';
import { Head, useForm, usePage } from '@inertiajs/react';
import { FormEventHandler, useState } from 'react';

type FaqForm = {
    type: Translation;
    question: Translation;
    answer: Translation;
};

interface PageProps extends SharedData {
    faq?: {
        id: string;
        type: Translation;
        question: Translation;
        answer: Translation;
    };
}

export default function UpsertFAQ() {
    const { faq } = usePage<PageProps>().props;

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Support',
            href: route('admin.supports.index'),
        },
        {
            title: 'FAQs',
            href: route('admin.faqs.index'),
        },
        {
            title: faq ? 'Update' : 'Create',
            href: route('admin.faqs.create'),
        },
    ];

    const [open, setOpen] = useState(false);
    const { data, setData, post, patch, errors, processing, reset } = useForm<Required<FaqForm>>({
        type: {
            en: faq ? faq.type.en : '',
            ti: faq ? faq.type.ti : '',
        },
        question: {
            en: faq ? faq.question.en : '',
            ti: faq ? faq.question.ti : '',
        },
        answer: {
            en: faq ? faq.answer.en : '',
            ti: faq ? faq.answer.ti : '',
        },
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        if (faq) {
            patch(route('admin.faqs.update', faq), {
                preserveScroll: true,
                onSuccess: () => {
                    reset();
                    setOpen(true);
                },
            });
        } else {
            post(route('admin.faqs.store'), {
                preserveScroll: true,
                onSuccess: () => {
                    reset();
                    setOpen(true);
                },
            });
        }
    };
    const title = `${faq ? 'Update' : 'Add'} FAQ`;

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
                                    {faq ? 'Update' : 'Save'}
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid w-full gap-2">
                                <Label htmlFor="business_phone">Type</Label>
                                <Select
                                    defaultValue={data.type.en}
                                    onValueChange={(value: string) => {
                                        const type = faqTypes.find((item) => item.en === value) as FAQType;
                                        setData('type', { ...data.type, en: value, ti: type.ti });
                                    }}
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Select type" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectGroup>
                                            <SelectLabel>Types</SelectLabel>
                                            {faqTypes.map((item) => (
                                                <SelectItem key={item.en} value={item.en}>
                                                    {item.en}
                                                </SelectItem>
                                            ))}
                                        </SelectGroup>
                                    </SelectContent>
                                </Select>

                                <InputError className="mt-2" message={getTranslationError(errors, 'type', 'en')} />
                            </div>
                            <div className="grid w-full gap-2">
                                <Label htmlFor="questionEn">Question (English)</Label>
                                <Input
                                    id="questionEn"
                                    className="mt-1 block w-full"
                                    value={data.question.en}
                                    onChange={(e) =>
                                        setData('question', {
                                            ...data.question,
                                            en: e.target.value,
                                        })
                                    }
                                    required
                                    placeholder="Question"
                                />

                                <InputError className="mt-2" message={getTranslationError(errors, 'question', 'en')} />
                            </div>
                            <div className="grid w-full gap-2">
                                <Label htmlFor="questionTi">Question (Tigrinya)</Label>
                                <Input
                                    id="questionTi"
                                    className="mt-1 block w-full"
                                    value={data.question.ti}
                                    onChange={(e) =>
                                        setData('question', {
                                            ...data.question,
                                            ti: e.target.value,
                                        })
                                    }
                                    required
                                    placeholder="Question"
                                />
                                <InputError className="mt-2" message={getTranslationError(errors, 'question', 'ti')} />
                            </div>

                            <div className="grid gap-2">
                                <Label htmlFor="answerEn">Answer (English)</Label>
                                <Textarea
                                    id="answerEn"
                                    className="mt-1 block w-full resize-none outline-none focus:ring-0"
                                    value={data.answer.en}
                                    onChange={(e) =>
                                        setData('answer', {
                                            ...data.answer,
                                            en: e.target.value,
                                        })
                                    }
                                    required
                                    placeholder="Answer in English"
                                />

                                <InputError className="mt-2" message={getTranslationError(errors, 'answer', 'en')} />
                            </div>
                            <div className="grid gap-2">
                                <Label htmlFor="answerTi">Answer (Tigrinya)</Label>
                                <Textarea
                                    id="answerTi"
                                    className="mt-1 block w-full resize-none outline-none focus:ring-0"
                                    value={data.answer.ti}
                                    onChange={(e) =>
                                        setData('answer', {
                                            ...data.answer,
                                            ti: e.target.value,
                                        })
                                    }
                                    required
                                    placeholder="Answer in Tigrinya"
                                />

                                <InputError className="mt-2" message={getTranslationError(errors, 'answer', 'ti')} />
                            </div>
                        </CardContent>
                    </Card>
                </form>

                <SuccessDialog open={open} onClose={setOpen} title={`FAQ ${faq ? 'Updated' : 'Added'} Successfully!`} />
            </div>
        </AppLayout>
    );
}
