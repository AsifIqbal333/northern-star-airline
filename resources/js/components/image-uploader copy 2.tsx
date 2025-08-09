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
    onChange?: (files: File[]) => void;
    error?: string;
    className?: string;
}

export default function ImageUploader({ name, value, initialPreview = [], onChange, error, className = '' }: ImageUploaderProps) {
    const [images, setImages] = useState<ImageFile[]>([]);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Initialize from initialPreview and value
    useEffect(() => {
        const initialImages: ImageFile[] = [];

        // Add preview images from initialPreview
        if (initialPreview && initialPreview.length) {
            initialPreview.forEach((url, index) => {
                initialImages.push({
                    id: `initial-${index}`,
                    file: null as unknown as File, // These are just for preview
                    url,
                });
            });
        }

        // Add any files already in the form value
        if (value && value.length) {
            Array.from(value).forEach((file) => {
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
    }, []);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (!files) return;

        const newImages: ImageFile[] = [];

        Array.from(files).forEach((file) => {
            // Check if file is an image
            if (!file.type.startsWith('image/')) return;

            const id = String(Date.now() + Math.random());
            const url = URL.createObjectURL(file);
            newImages.push({ id, file, url });
        });

        const updatedImages = [...images, ...newImages];
        setImages(updatedImages);

        // Notify parent component about the change
        if (onChange) {
            const filesOnly = updatedImages.filter((img) => img.file instanceof File).map((img) => img.file);
            onChange(filesOnly);
        }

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

        Array.from(files).forEach((file) => {
            // Check if file is an image
            if (!file.type.startsWith('image/')) return;

            const id = String(Date.now() + Math.random());
            const url = URL.createObjectURL(file);
            newImages.push({ id, file, url });
        });

        const updatedImages = [...images, ...newImages];
        setImages(updatedImages);

        // Notify parent component about the change
        if (onChange) {
            const filesOnly = updatedImages.filter((img) => img.file instanceof File).map((img) => img.file);
            onChange(filesOnly);
        }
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
        if (onChange) {
            const filesOnly = updatedImages.filter((img) => img.file instanceof File).map((img) => img.file);
            onChange(filesOnly);
        }
    };

    return (
        <div className={cn('w-full p-4', className)}>
            <div className="flex flex-col gap-6">
                {error && <p className="text-sm text-red-500">{error}</p>}

                <div className="flex min-h-40 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-gray-300 p-4 transition-colors hover:border-gray-400">
                    <input type="file" name={name} ref={fileInputRef} onChange={handleFileChange} accept="image/*" multiple className="hidden" />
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
                            <p className="mb-2 text-sm text-gray-600">Drag and drop images here</p>
                            <Button variant="outline" onClick={handleUploadClick} className="mt-3">
                                Upload Images
                            </Button>
                        </div>
                    </div>
                </div>

                {images.length > 0 && (
                    <div className="z-99999 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                        {images.map((image) => (
                            <div key={image.id} className="group relative overflow-hidden rounded-lg border border-gray-200">
                                <img src={image.url} alt="Uploaded preview" className="h-40 w-full object-cover" />
                                {/* opacity-0 transition-opacity group-hover:opacity-100 */}
                                <Button
                                    type="button"
                                    onClick={() => handleDeleteImage(image.id)}
                                    className="absolute top-2 right-2 size-6 cursor-pointer rounded-full bg-red-500 p-1 text-white opacity-0 transition-opacity group-hover:opacity-100 hover:bg-red-500 hover:text-white"
                                    aria-label="Delete image"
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
