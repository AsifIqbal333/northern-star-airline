import ErrorList from '@/components/error-list';
import ImageUploader from '@/components/image-uploader';
import InputError from '@/components/input-error';
import MultilingualTabs from '@/components/multi-lingual-tabs';
import SuccessDialog from '@/components/success-dialog';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import AppLayout from '@/layouts/app-layout';
import { getLaguageName, getTranslationError } from '@/lib/utils';
import { DefaultLanguages, SelectOption, SharedData, Translation, type BreadcrumbItem } from '@/types';
import { Color, Product } from '@/types/database';
import { Head, useForm, usePage } from '@inertiajs/react';
import { Info, Trash2, Upload, X } from 'lucide-react';
import { FormEventHandler, useRef, useState } from 'react';
import Select, { MultiValue } from 'react-select';

type ProductForm = {
    name: Translation;
    excerpt: Translation;
    description: Translation;
    categories: number[];
    measurement: string;
    images: File[];
    oldImages: string[];
    colors: Color[];
};

interface PageProps extends SharedData {
    product?: Product;
    categories: SelectOption<number>[];
}

export default function UpsertProduct() {
    const { product, categories } = usePage<PageProps>().props;
    const title = `${product ? 'Update' : 'Add'} Product`;

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: 'Products & Services',
            href: route('admin.products.index'),
        },
        {
            title,
            href: '',
        },
    ];

    const [open, setOpen] = useState(false);
    const [selectedCategories, setSelectedCategories] = useState<SelectOption<number>[]>(() => {
        if (!product) return [];
        return product.categories.map((item) => {
            return {
                value: item.category_id,
                label: item.name.en,
            };
        });
    });
    const { data, setData, post, reset, errors, processing } = useForm<Required<ProductForm>>({
        name: {
            en: product ? product.name.en : '',
            ti: product ? product.name.ti : '',
        },
        excerpt: {
            en: product ? product.excerpt.en : '',
            ti: product ? product.excerpt.ti : '',
        },
        description: {
            en: product ? product.description.en : '',
            ti: product ? product.description.ti : '',
        },
        categories: product ? product.categories.map((item) => item.category_id) : [],
        measurement: product ? product.measurement : '',
        images: [] as File[],
        oldImages: product ? product.images : [],
        colors: !product
            ? ([] as Color[])
            : product.colors.map((item) => {
                  return {
                      id: item.id,
                      name: !Array.isArray(item.name) ? item.name : { en: '', ti: '' },
                      price: item.price,
                      sku: item.sku,
                      stock: item.stock,
                      image: null,
                      imageUrl: item.imageUrl,
                  };
              }),
    });
    const newColor: Color = { id: null, image: null, imageUrl: '', name: { en: '', ti: '' }, price: '', sku: '', stock: 0 };
    const [colors, setColors] = useState<Color[]>(() => {
        if (product) {
            return data.colors;
        } else {
            return [newColor];
        }
    });

    // Handle image changes
    const handleImagesChange = (files: File[], oldImages: string[]) => {
        setData('images', files);
        setData('oldImages', oldImages);
    };

    const fileInputRefs = useRef<(HTMLInputElement | null)[]>([]);
    // console.log(errors);

    const submit: FormEventHandler = (e) => {
        e.preventDefault();
        const action = product ? route('admin.products.update', product.id) : route('admin.products.store');
        post(action, {
            preserveScroll: true,
            forceFormData: true,
            onSuccess: () => {
                reset();
                setOpen(true);
            },
        });

        // setOpen(true);
        // console.log(data);
    };

    const addColor = () => {
        setColors([...colors, newColor]);
    };

    const deleteColor = (index: number) => {
        if (colors.length > 1) {
            const updatedColors = colors.filter((_, i) => i !== index);
            setColors(updatedColors);
            setData('colors', updatedColors);
        }
    };

    // Update color name
    const updateName = (index: number, lang: keyof Translation, value: string) => {
        const updatedColors = [...colors];
        updatedColors[index].name[lang] = value;
        setColors(updatedColors);
        // update data colors
        setData('colors', updatedColors);
    };

    const updateColor = (index: number, field: keyof Color, value: string | number) => {
        const updatedColors = colors.map((feature, i) => {
            if (i === index) {
                const updatedFeature = { ...feature, [field]: value };

                return updatedFeature;
            }
            return feature;
        });
        setColors(updatedColors);
        setData('colors', updatedColors);
    };

    // Handle image upload
    const handleImageUpload = (index: number, file: File) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const updatedColors = [...colors];
            updatedColors[index].image = file;
            updatedColors[index].imageUrl = e.target?.result as string;
            setColors(updatedColors);
            // update data colors
            setData('colors', updatedColors);
        };
        reader.readAsDataURL(file);
    };

    // Remove image
    const removeImage = (index: number) => {
        const updatedColors = [...colors];
        updatedColors[index].image = null;
        updatedColors[index].imageUrl = '';
        setColors(updatedColors);
        // update data colors
        setData('colors', updatedColors);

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
            <Head title="Products & Services" />

            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <form onSubmit={submit} className="space-y-6">
                    <Card className="w-full">
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <CardTitle className="capitalize">{product ? 'update' : 'Add new'} product</CardTitle>
                                <Button type="submit" variant={'theme'} disabled={processing}>
                                    {product ? 'Update' : 'Save'} Product
                                </Button>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <ErrorList errors={errors} />
                            <div className="grid w-full gap-2">
                                <Label htmlFor="categories">Categories</Label>
                                <Select
                                    options={categories}
                                    isMulti
                                    onChange={(newValue: MultiValue<SelectOption<number>>) => {
                                        setSelectedCategories(newValue as SelectOption<number>[]);
                                        setData(
                                            'categories',
                                            newValue.map((item) => item.value),
                                        );
                                    }}
                                    value={selectedCategories}
                                    name="categories"
                                    // className="basic-multi-select"
                                    // classNames={{
                                    //     control: (state) => (state.isFocused ? 'border-red-600' : 'border-grey-300'),
                                    // }}
                                    // classNamePrefix="select"
                                    styles={{
                                        control: (base, state) => ({
                                            ...base,
                                            boxShadow: state.isFocused ? 'red' : base.boxShadow,
                                            borderColor: state.isFocused ? '#dedede' : base.borderColor,
                                        }),
                                    }}
                                />

                                <InputError className="mt-2" message={errors.categories} />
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
                                                    Name of product. This will also used as SEO title. Enter a short, catchy title for your product.
                                                    This is what users will see first, so make it engaging and relevant to the content.
                                                </p>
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
                                                    placeholder={`Title in ${getLaguageName(langCode)}`}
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
                                    <Label htmlFor="excerpt">Excerpt</Label>
                                    <Tooltip>
                                        <TooltipTrigger>
                                            <Info size={16} className="text-blue-500" />
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>
                                                Write a brief summary or teaser of the product. This will appear in listings and previews. Keep it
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
                                                placeholder={`Excerpt in ${getLaguageName(langCode)}`}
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
                                                understand your product — include important keywords you want to rank for.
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
                                    <Label htmlFor="measurement">Measurement</Label>
                                    <Tooltip>
                                        <TooltipTrigger>
                                            <Info size={16} className="text-blue-500" />
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>
                                                Specify the product's dimensions (e.g., length, width, height) in appropriate units. This helps
                                                customers understand the size and fit of the product accurately.
                                            </p>
                                        </TooltipContent>
                                    </Tooltip>
                                </div>
                                <Input
                                    id="stock"
                                    className="mt-1 block w-full"
                                    value={data.measurement}
                                    onChange={(e) => setData('measurement', e.target.value)}
                                    required
                                    placeholder="Product Measurement"
                                />

                                <InputError className="mt-2" message={errors.measurement} />
                            </div>

                            <div className="grid w-full gap-2">
                                <Label htmlFor="productDescription">Product Images</Label>
                                <ImageUploader name="images" onChange={handleImagesChange} error={errors.images} initialPreview={data.oldImages} />

                                <InputError className="mt-2" message={errors.images} />
                            </div>

                            <hr />
                            {/* product colors */}
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <h3 className="tetx-lg font-medium capitalize">Color Varients </h3>
                                    <Tooltip>
                                        <TooltipTrigger>
                                            <Info size={16} className="text-blue-500" />
                                        </TooltipTrigger>
                                        <TooltipContent>
                                            <p>
                                                Variants represent different versions of the same product, such as color, size, or material. Adding a
                                                color variant means each color will be tracked separately with its own SKU.
                                            </p>
                                        </TooltipContent>
                                    </Tooltip>
                                </div>
                                <Button type="button" variant={'outline-theme'} onClick={addColor}>
                                    Add New
                                </Button>
                            </div>
                            <div className="space-y-6">
                                {colors.map((color, index) => {
                                    return (
                                        <Card key={index} className="relative">
                                            <CardHeader className="">
                                                <div className="flex items-center justify-between">
                                                    <CardTitle className="text-lg">Color Varient {index + 1}</CardTitle>
                                                    {colors.length > 1 && (
                                                        <Button onClick={() => deleteColor(index)} variant="destructive" size="sm">
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    )}
                                                </div>
                                            </CardHeader>

                                            <CardContent className="space-y-6">
                                                {/* Image Upload Color */}
                                                <div className="space-y-3">
                                                    <div className="flex items-center gap-2">
                                                        <Label className="text-sm font-medium">Image (Optional)</Label>
                                                        <Tooltip>
                                                            <TooltipTrigger>
                                                                <Info size={16} className="text-blue-500" />
                                                            </TooltipTrigger>
                                                            <TooltipContent>
                                                                <p>
                                                                    Optional: Upload an image in this color to enhance this varient visually. If not
                                                                    provided then relavant color shade will be used.
                                                                </p>
                                                            </TooltipContent>
                                                        </Tooltip>
                                                    </div>
                                                    <div className="flex flex-col gap-3">
                                                        {color.imageUrl && (
                                                            <div className="relative inline-block">
                                                                <img
                                                                    src={color.imageUrl}
                                                                    alt={`Color ${index + 1}`}
                                                                    className="h-32 w-full max-w-sm rounded-lg border object-cover sm:h-40"
                                                                />
                                                                <Button
                                                                    onClick={() => removeImage(index)}
                                                                    variant="destructive"
                                                                    size="sm"
                                                                    className="absolute top-2 right-2"
                                                                    type="button"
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
                                                                {color.image ? 'Change Image' : 'Upload Image'}
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </div>

                                                {/* Heading Color */}
                                                <div className="space-y-3">
                                                    <div className="flex items-center gap-2">
                                                        <Label className="text-sm font-medium">Name</Label>
                                                        <Tooltip>
                                                            <TooltipTrigger>
                                                                <Info size={16} className="text-blue-500" />
                                                            </TooltipTrigger>
                                                            <TooltipContent>
                                                                <p>Name of color eg. Black, Red in both English and Tigrinya.</p>
                                                            </TooltipContent>
                                                        </Tooltip>
                                                    </div>
                                                    <MultilingualTabs
                                                        values={color.name}
                                                        onChange={(lang: DefaultLanguages, value: string) => updateName(index, lang, value)}
                                                        renderContent={(langCode, value, onChange) => (
                                                            <Input
                                                                placeholder={`Name in ${getLaguageName(langCode)}`}
                                                                value={value}
                                                                onChange={(e) => onChange(e.target.value)}
                                                                className="w-full"
                                                            />
                                                        )}
                                                    />
                                                </div>

                                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                                    <div className="grid w-full gap-2">
                                                        <div className="flex items-center gap-2">
                                                            <Label htmlFor="price">Price</Label>
                                                            <Tooltip>
                                                                <TooltipTrigger>
                                                                    <Info size={16} className="text-blue-500" />
                                                                </TooltipTrigger>
                                                                <TooltipContent>
                                                                    <p>Price of product for this color varient.</p>
                                                                </TooltipContent>
                                                            </Tooltip>
                                                        </div>
                                                        <Input
                                                            type="number"
                                                            id="price"
                                                            className="mt-1 block w-full"
                                                            value={color.price}
                                                            onChange={(e) => updateColor(index, 'price', e.target.value)}
                                                            required
                                                            placeholder="Price"
                                                        />
                                                    </div>

                                                    <div className="grid w-full gap-2">
                                                        <div className="flex items-center gap-2">
                                                            <Label htmlFor="stock">Stock Availability</Label>
                                                            <Tooltip>
                                                                <TooltipTrigger>
                                                                    <Info size={16} className="text-blue-500" />
                                                                </TooltipTrigger>
                                                                <TooltipContent>
                                                                    <p>Stock availability of product for this color varient</p>
                                                                </TooltipContent>
                                                            </Tooltip>
                                                        </div>
                                                        <Input
                                                            type="number"
                                                            id="stock"
                                                            className="mt-1 block w-full"
                                                            value={color.stock}
                                                            onChange={(e) => updateColor(index, 'stock', e.target.value)}
                                                            required
                                                            placeholder="Stock Availability"
                                                        />
                                                    </div>
                                                </div>
                                                <div className="grid w-full gap-2">
                                                    <div className="flex items-center gap-2">
                                                        <Label htmlFor="sku">Product SKU</Label>
                                                        <Tooltip>
                                                            <TooltipTrigger>
                                                                <Info size={16} className="text-blue-500" />
                                                            </TooltipTrigger>
                                                            <TooltipContent>
                                                                <p>
                                                                    Unique product sku for this color varient for inventory tracking, fulfillment etc.
                                                                </p>
                                                            </TooltipContent>
                                                        </Tooltip>
                                                    </div>
                                                    <Input
                                                        id="price"
                                                        className="mt-1 block w-full"
                                                        value={color.sku}
                                                        onChange={(e) => updateColor(index, 'sku', e.target.value)}
                                                        required
                                                        placeholder="Product SKU"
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
            </div>

            <SuccessDialog
                open={open}
                onClose={() => {
                    setOpen((state) => !state);
                    window.location.reload();
                }}
                title="Product Added Successfully!"
            />
        </AppLayout>
    );
}
