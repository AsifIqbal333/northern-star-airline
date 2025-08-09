import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Upload, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

interface ImageFile {
    id: string;
    file: File;
    url: string;
}

interface ImageUploaderProps {
    name: string;
    value?: File[] | null;
    initialPreview?: string[];
    onChange?: (files: File[], oldFiles: string[]) => void;
    error?: string;
    className?: string;
    multiple?: boolean;
}

export default function ImageUploader({ name, value, initialPreview = [], onChange, error, className = '', multiple = true }: ImageUploaderProps) {
    const [images, setImages] = useState<ImageFile[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Initialize from initialPreview and value
    useEffect(() => {
        const initialImages: ImageFile[] = [];

        // Add preview images from initialPreview
        if (initialPreview && initialPreview.length) {
            const previewsToAdd = multiple ? initialPreview : initialPreview.slice(0, 1);
            previewsToAdd.forEach((url, index) => {
                initialImages.push({
                    id: `initial-${index}`,
                    file: null as unknown as File, // These are just for preview
                    url,
                });
            });
        }

        // Add any files already in the form value
        if (value && value.length) {
            const filesToAdd = multiple ? Array.from(value) : Array.from(value).slice(0, 1);
            filesToAdd.forEach((file) => {
                if (file && file.type.startsWith('image/')) {
                    const id = String(Date.now() + Math.random());
                    const url = URL.createObjectURL(file);
                    initialImages.push({ id, file, url });
                }
            });
        }

        if (initialImages.length) {
            setImages(initialImages);
        }
    }, [multiple]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files) return;

        const newImages: ImageFile[] = [];

        const filesToProcess = multiple ? Array.from(files) : Array.from(files).slice(0, 1);
        filesToProcess.forEach((file) => {
            // Check if file is an image
            if (!file.type.startsWith('image/')) return;

            const id = String(Date.now() + Math.random());
            const url = URL.createObjectURL(file);
            newImages.push({ id, file, url });
        });

        const updatedImages = multiple ? [...images, ...newImages] : newImages;
        setImages(updatedImages);

        // Notify parent component about the change
        handleFileChanges(updatedImages);
        // if (onChange) {
        //     const filesOnly = updatedImages.filter((img) => img.file instanceof File).map((img) => img.file);
        //     const oldFiles = updatedImages.filter((img) => !img.file).map((img) => img.url);
        //     onChange(filesOnly, oldFiles);
        // }

        // Reset file input
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();

        const files = e.dataTransfer.files;
        if (!files) return;

        const newImages: ImageFile[] = [];

        const filesToProcess = multiple ? Array.from(files) : Array.from(files).slice(0, 1);
        filesToProcess.forEach((file) => {
            // Check if file is an image
            if (!file.type.startsWith('image/')) return;

            const id = String(Date.now() + Math.random());
            const url = URL.createObjectURL(file);
            newImages.push({ id, file, url });
        });

        const updatedImages = multiple ? [...images, ...newImages] : newImages;
        setImages(updatedImages);

        // Notify parent component about the change
        handleFileChanges(updatedImages);
        // if (onChange) {
        //     const filesOnly = updatedImages.filter((img) => img.file instanceof File).map((img) => img.file);
        //     const oldFiles = updatedImages.filter((img) => !img.file).map((img) => img.url);
        //     onChange(filesOnly, oldFiles);
        // }
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
    };

    const handleUploadClick = () => {
        if (fileInputRef.current) {
            fileInputRef.current.click();
        }
    };

    const handleDeleteImage = (id: string) => {
        const updatedImages = images.filter((image) => image.id !== id);
        setImages(updatedImages);

        // Notify parent component about the change
        handleFileChanges(updatedImages);
        // if (onChange) {
        //     const filesOnly = updatedImages.filter((img) => img.file instanceof File).map((img) => img.file);
        //     onChange(filesOnly);
        // }
    };

    const handleFileChanges = (updatedImages: ImageFile[]) => {
        if (onChange) {
            const filesOnly = updatedImages.filter((img) => img.file instanceof File).map((img) => img.file);
            const oldFiles = updatedImages.filter((img) => !img.file).map((img) => img.url);
            onChange(filesOnly, oldFiles);
        }
    };

    return (
        <div className={cn('w-full p-4', className)}>
            <div className="flex flex-col gap-6">
                {error && <p className="text-sm text-red-500">{error}</p>}

                <div className="flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 p-4 transition-colors hover:border-gray-400">
                    <input
                        type="file"
                        name={name}
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept="image/*"
                        multiple={multiple}
                        className="hidden"
                    />
                    <div
                        className="flex h-full w-full flex-col items-center justify-center gap-4 p-8"
                        onDrop={handleDrop}
                        onDragOver={handleDragOver}
                        onClick={handleUploadClick}
                    >
                        <div className="rounded-full bg-gray-100 p-4">
                            <Upload className="h-6 w-6 text-gray-500" />
                        </div>
                        <div className="text-center">
                            <p className="mb-2 text-sm text-gray-600">Drag and drop {multiple ? 'images' : 'an image'} here</p>
                            <Button type="button" variant="outline" onClick={handleUploadClick} className="mt-3">
                                Upload {multiple ? 'Images' : 'Image'}
                            </Button>
                        </div>
                    </div>
                </div>

                {images.length > 0 && (
                    <div
                        className={cn(
                            'z-99999 grid gap-4',
                            multiple ? 'grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4' : 'mx-auto max-w-xs grid-cols-1',
                        )}
                    >
                        {images.map((image) => (
                            <div key={image.id} className="group relative overflow-hidden rounded-lg border border-gray-200">
                                <img
                                    src={image.url}
                                    alt={multiple ? 'Uploaded preview' : 'Uploaded image preview'}
                                    className="h-40 w-full object-cover"
                                />
                                <Button
                                    type="button"
                                    onClick={() => handleDeleteImage(image.id)}
                                    className="absolute top-2 right-2 size-6 cursor-pointer rounded-full bg-red-500 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100 hover:bg-red-500 hover:text-white"
                                    aria-label={multiple ? 'Delete image' : 'Remove image'}
                                    size={'icon'}
                                    variant={'outline'}
                                >
                                    <X className="h-3 w-3" />
                                </Button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
