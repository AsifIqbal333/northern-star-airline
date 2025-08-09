import ErrorList from '@/components/error-list';
import ImageUploader from '@/components/image-uploader';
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
import { placeTypes } from '@/lib/data';
import { getLaguageName, getTranslationError } from '@/lib/utils';
import { DefaultLanguages, SharedData, Translation, type BreadcrumbItem } from '@/types';
import { Place } from '@/types/database';
import { Head, useForm, usePage } from '@inertiajs/react';
import { Info, Trash2, Upload, X } from 'lucide-react';
import { FormEventHandler, useRef, useState } from 'react';

type PlaceSection = {
    id: number | null;
    heading: Translation;
    content: Translation;
    image?: File | null;
    imageUrl: string | null;
};

type PlaceForm = {
    type: string;
    title: Translation;
    excerpt: Translation;
    description: Translation;
    thumbnail: File | null;
    bannerImage: File | null;
    featureImages: File[];
    sections: PlaceSection[];
    oldFeatureImages: string[];
};

interface PageProps extends SharedData {
    place?: Place;
}

export default function UpsertPlace() {
    const { place } = usePage<PageProps>().props;

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Places',
            href: route('admin.places.index'),
        },
        {
            title: place ? 'Update' : 'Create',
            href: route('admin.places.create'),
        },
    ];

    const { data, setData, post, errors, processing, reset } = useForm<Required<PlaceForm>>({
        type: place ? place.type : '',
        // type: {
        //     en: place ? place.type.en : '',
        //     ti: place ? place.type.ti : '',
        // },
        title: {
            en: place ? place.title.en : '',
            ti: place ? place.title.ti : '',
        },
        excerpt: {
            en: place ? place.excerpt.en : '',
            ti: place ? place.excerpt.ti : '',
        },
        description: {
            en: place ? place.description.en : '',
            ti: place ? place.description.ti : '',
        },
        thumbnail: null,
        bannerImage: null,
        featureImages: [] as File[],
        oldFeatureImages: place ? place.feature_images : [],
        sections: !place
            ? ([] as PlaceSection[])
            : place.sections.map((item) => {
                  return {
                      id: item.id,
                      heading: !Array.isArray(item.heading) ? item.heading : { en: '', ti: '' },
                      content: item.content ?? { en: '', ti: '' },
                      image: null,
                      imageUrl: item.image,
                  };
              }),
    });

    const [open, setOpen] = useState(false);
    const [sections, setSections] = useState<PlaceSection[]>(() => {
        if (place) {
            return data.sections;
        } else {
            return [{ id: null, image: null, imageUrl: '', heading: { en: '', ti: '' }, content: { en: '', ti: '' } }];
        }
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        if (place) {
            post(route('admin.places.update', place.id), {
                preserveScroll: true,
                forceFormData: true,
                onSuccess: () => {
                    reset();
                    setOpen(true);
                },
            });
        } else {
            post(route('admin.places.store'), {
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

    const title = `${place ? 'Update' : 'Add'} Place`;

    // Handle image changes
    const handleImagesChange = (files: File[], oldFiles: string[]) => {
        setData('featureImages', files);
        setData('oldFeatureImages', oldFiles);
    };

    const fileInputRefs = useRef<(HTMLInputElement | null)[]>([]);

    // Add a new section
    const addSection = () => {
        setSections([
            ...sections,
            {
                id: null,
                heading: { en: '', ti: '' },
                content: { en: '', ti: '' },
                image: null,
                imageUrl: '',
            },
        ]);
    };

    // Remove a section
    const removeSection = (index: number) => {
        if (sections.length > 1) {
            const updatedSections = sections.filter((_, i) => i !== index);
            setSections(updatedSections);
            // Clean up the file input ref
            fileInputRefs.current = fileInputRefs.current.filter((_, i) => i !== index);

            // update data sections
            setData('sections', updatedSections);
        }
    };

    // Update section heading
    const updateHeading = (index: number, lang: keyof Translation, value: string) => {
        const updatedSections = [...sections];
        updatedSections[index].heading[lang] = value;
        setSections(updatedSections);
        // update data sections
        setData('sections', updatedSections);
    };

    // Update section content
    const updateContent = (index: number, lang: keyof Translation, value: string) => {
        const updatedSections = [...sections];
        updatedSections[index].content[lang] = value;
        setSections(updatedSections);
        // update data sections
        setData('sections', updatedSections);
    };

    // Handle image upload
    const handleImageUpload = (index: number, file: File) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const updatedSections = [...sections];
            updatedSections[index].image = file;
            updatedSections[index].imageUrl = e.target?.result as string;
            setSections(updatedSections);
            // update data sections
            setData('sections', updatedSections);
        };
        reader.readAsDataURL(file);
    };

    // Remove image
    const removeImage = (index: number) => {
        const updatedSections = [...sections];
        updatedSections[index].image = null;
        updatedSections[index].imageUrl = '';
        setSections(updatedSections);
        // update data sections
        setData('sections', updatedSections);

        // Clear the file input
        if (fileInputRefs.current[index]) {
            fileInputRefs.current[index]!.value = '';
        }
    };

    // Handle file input change
    const handleFileChange = (index: number, event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            handleImageUpload(index, file);
        }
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
                                    {place ? 'Update' : 'Save'}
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
                                        // const type = placeTypes.find((item) => item.en === value) as FAQType;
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
                                            {placeTypes.map((item) => (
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
                                <div className="space-y-3">
                                    <div className="flex items-center gap-2">
                                        <Label className="text-sm font-medium">Title</Label>
                                        <Tooltip>
                                            <TooltipTrigger>
                                                <Info size={16} className="text-blue-500" />
                                            </TooltipTrigger>
                                            <TooltipContent>
                                                <p>
                                                    Name of place. This will also used as SEO title. Enter a short, catchy title for your place. This
                                                    is what users will see first, so make it engaging and relevant to the content.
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
                                    <Label htmlFor="excerpt">excerpt</Label>
                                    <Tooltip>
                                        <TooltipTrigger>
                                            <Info size={16} className="text-blue-500" />
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>
                                                Write a brief summary or teaser of the place. This will appear in listings and previews. Keep it
                                                engaging to encourage clicks.
                                            </p>
                                        </TooltipContent>
                                    </Tooltip>
                                </div>

                                <MultilingualTabs
                                    values={data.excerpt}
                                    onChange={(lang: DefaultLanguages, value: string) =>
                                        setData('excerpt', {
                                            ...data.excerpt,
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
                                                placeholder={`excerpt in ${getLaguageName(langCode)}`}
                                            />
                                            <InputError className="mt-2" message={getTranslationError(errors, 'excerpt', langCode)} />
                                        </>
                                    )}
                                />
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
                                <div className="flex items-center gap-2">
                                    <Label htmlFor="thumbnail">Thumbnail Image</Label>
                                    <Tooltip>
                                        <TooltipTrigger>
                                            <Info size={16} className="text-blue-500" />
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>Upload a image used for place previews (e.g., in search results or place listings)</p>
                                        </TooltipContent>
                                    </Tooltip>
                                </div>

                                <Input
                                    id="thumbnail"
                                    type="file"
                                    className="mt-1 block w-full"
                                    // @ts-expect-error file-will-always-there
                                    onChange={(e) => setData('thumbnail', e.target.files[0])}
                                    required={!place}
                                />
                                {place && <small className="text-blue-500">Leave it blank if you want old image.</small>}
                                <InputError className="mt-2" message={errors.thumbnail} />
                                {place && (
                                    <img
                                        src={place.thumbnail_image}
                                        alt={`Thumbnail image`}
                                        className="h-32 w-full max-w-sm rounded-lg border object-cover sm:h-40"
                                    />
                                )}
                            </div>
                            <div className="grid w-full gap-2">
                                <div className="flex items-center gap-2">
                                    <Label htmlFor="heroImage">Banner Image</Label>
                                    <Tooltip>
                                        <TooltipTrigger>
                                            <Info size={16} className="text-blue-500" />
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>Upload a large, high-quality image that will appear at the top of the place post when opened.</p>
                                        </TooltipContent>
                                    </Tooltip>
                                </div>

                                <Input
                                    id="bannerImage"
                                    type="file"
                                    className="mt-1 block w-full"
                                    // @ts-expect-error file-will-always-there
                                    onChange={(e) => setData('bannerImage', e.target.files[0])}
                                    required={!place}
                                />
                                {place && <small className="text-blue-500">Leave it blank if you want old image.</small>}
                                <InputError className="mt-2" message={errors.bannerImage} />
                                {place && (
                                    <img
                                        src={place.banner_image}
                                        alt={`Banner image`}
                                        className="h-32 w-full max-w-sm rounded-lg border object-cover sm:h-40"
                                    />
                                )}
                            </div>
                            <hr />

                            <div className="grid w-full gap-2">
                                <div className="flex items-center gap-2">
                                    <Label htmlFor="featureImages">Feature Images</Label>
                                    <Tooltip>
                                        <TooltipTrigger>
                                            <Info size={16} className="text-blue-500" />
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>
                                                Upload one or more images that showcase key parts of your place content. These images may appear
                                                within the post or in galleries. Use high-quality visuals that support your story.
                                            </p>
                                        </TooltipContent>
                                    </Tooltip>
                                </div>

                                <ImageUploader
                                    name="images"
                                    onChange={handleImagesChange}
                                    error={errors.featureImages}
                                    initialPreview={place ? place.feature_images : []}
                                />

                                <InputError className="mt-2" message={errors.featureImages} />
                            </div>
                            <hr />
                            {/* content sections */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <h3 className="tetx-lg font-medium capitalize">Content Sections</h3>
                                    <Tooltip>
                                        <TooltipTrigger>
                                            <Info size={16} className="text-blue-500" />
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>
                                                Add multiple sections to structure your place. Each section can have its own heading, content, and
                                                image to create a well-organized and visually engaging post.
                                            </p>
                                        </TooltipContent>
                                    </Tooltip>
                                </div>
                                <Button type="button" variant={'outline-theme'} onClick={addSection}>
                                    Add New
                                </Button>
                            </div>
                            <div className="space-y-6">
                                {sections.map((section, index) => {
                                    return (
                                        <Card key={index} className="relative">
                                            <CardHeader className="">
                                                <div className="flex items-center justify-between">
                                                    <CardTitle className="text-lg">Section {index + 1}</CardTitle>
                                                    {sections.length > 1 && (
                                                        <Button onClick={() => removeSection(index)} variant="destructive" size="sm">
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    )}
                                                </div>
                                            </CardHeader>

                                            <CardContent className="space-y-6">
                                                {/* Image Upload Section */}
                                                <div className="space-y-3">
                                                    <div className="flex items-center gap-2">
                                                        <Label className="text-sm font-medium">Image (Optional)</Label>
                                                        <Tooltip>
                                                            <TooltipTrigger>
                                                                <Info size={16} className="text-blue-500" />
                                                            </TooltipTrigger>
                                                            <TooltipContent>
                                                                <p>
                                                                    Optional: Upload an image to enhance this section visually. If an image is added,
                                                                    the layout will switch to a side-by-side format (image left, text right). If left
                                                                    empty, the section will be shown in a full-width centered layout.
                                                                </p>
                                                            </TooltipContent>
                                                        </Tooltip>
                                                    </div>
                                                    <div className="flex flex-col gap-3">
                                                        {section.imageUrl && (
                                                            <div className="relative inline-block">
                                                                <img
                                                                    src={section.imageUrl}
                                                                    alt={`Section ${index + 1}`}
                                                                    className="h-32 w-full max-w-sm rounded-lg border object-cover sm:h-40"
                                                                />
                                                                <Button
                                                                    onClick={() => removeImage(index)}
                                                                    variant="destructive"
                                                                    size="sm"
                                                                    className="absolute top-2 right-2"
                                                                >
                                                                    <X className="h-4 w-4" />
                                                                </Button>
                                                            </div>
                                                        )}
                                                        <div className="flex items-center gap-2">
                                                            <Input
                                                                type="file"
                                                                accept="image/*"
                                                                onChange={(e) => handleFileChange(index, e)}
                                                                ref={(el) => {
                                                                    if (!fileInputRefs.current[index]) {
                                                                        fileInputRefs.current[index] = el;
                                                                    }
                                                                }}
                                                                className="hidden"
                                                                id={`image-upload-${index}`}
                                                            />
                                                            <Button
                                                                type="button"
                                                                variant="outline"
                                                                size="sm"
                                                                onClick={() => fileInputRefs.current[index]?.click()}
                                                            >
                                                                <Upload className="mr-2 h-4 w-4" />
                                                                {section.image ? 'Change Image' : 'Upload Image'}
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Heading Section */}
                                                <div className="space-y-3">
                                                    <div className="flex items-center gap-2">
                                                        <Label className="text-sm font-medium">Heading</Label>
                                                        <Tooltip>
                                                            <TooltipTrigger>
                                                                <Info size={16} className="text-blue-500" />
                                                            </TooltipTrigger>
                                                            <TooltipContent>
                                                                <p>Add a heading for this section (optional). Helps break your place into parts.</p>
                                                            </TooltipContent>
                                                        </Tooltip>
                                                    </div>
                                                    <MultilingualTabs
                                                        values={section.heading}
                                                        onChange={(lang: DefaultLanguages, value: string) => updateHeading(index, lang, value)}
                                                        renderContent={(langCode, value, onChange) => (
                                                            <Input
                                                                placeholder={`Heading in ${getLaguageName(langCode)}`}
                                                                value={value}
                                                                onChange={(e) => onChange(e.target.value)}
                                                                className="w-full"
                                                            />
                                                        )}
                                                    />
                                                </div>

                                                {/* Content Section */}
                                                <div className="space-y-3">
                                                    <div className="flex items-center gap-2">
                                                        <Label className="text-sm font-medium">Content</Label>
                                                        <Tooltip>
                                                            <TooltipTrigger>
                                                                <Info size={16} className="text-blue-500" />
                                                            </TooltipTrigger>
                                                            <TooltipContent>
                                                                <p>Write the main content for this section. Keep it clear and helpful.</p>
                                                            </TooltipContent>
                                                        </Tooltip>
                                                    </div>
                                                    <MultilingualTabs
                                                        values={section.content}
                                                        onChange={(lang: DefaultLanguages, value: string) => updateContent(index, lang, value)}
                                                        renderContent={(langCode, value, onChange) => (
                                                            <Textarea
                                                                placeholder={`Content in ${getLaguageName(langCode)}`}
                                                                value={value}
                                                                onChange={(e) => onChange(e.target.value)}
                                                                className="resize-vertical min-h-[100px] w-full"
                                                            />
                                                        )}
                                                    />
                                                </div>
                                            </CardContent>
                                        </Card>
                                    );
                                })}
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
                    title={`Place ${place ? 'Updated' : 'Added'} Successfully!`}
                />
            </div>
        </AppLayout>
    );
}
