import { cn } from '@/lib/utils';
import { trans } from 'laravel-translator';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { KeyboardEvent, useState } from 'react';
import { Badge } from './ui/badge';

// Define interfaces for type safety
interface ImageItem {
    src: string;
    alt: string;
    badge?: string;
    featured?: boolean;
}

interface ImageGalleryProps {
    images?: ImageItem[];
    className?: string;
}

export default function ImageGallery({ images, className }: ImageGalleryProps) {
    const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

    // Default images for the gallery
    const defaultImages: ImageItem[] = [
        {
            src: '/api/placeholder/800/500',
            alt: 'Hotel room with two beds and window',
            featured: true,
        },
        {
            src: '/api/placeholder/400/300',
            alt: 'Hotel room interior',
        },
        {
            src: '/api/placeholder/400/300',
            alt: 'Hotel exterior at night',
            badge: 'FREE PARKING',
        },
        {
            src: '/api/placeholder/400/300',
            alt: 'Kitchen area',
        },
        {
            src: '/api/placeholder/400/300',
            alt: 'Lounge area',
        },
        {
            src: '/api/placeholder/400/300',
            alt: 'Dining area',
        },
    ];

    // Use provided images or defaults, ensuring we have a valid array
    const galleryImages: ImageItem[] = Array.isArray(images) && images.length > 0 ? images : defaultImages;

    // Handle opening the overlay with the clicked image
    const openOverlay = (index: number): void => {
        setSelectedImageIndex(index);
        document.body.style.overflow = 'hidden'; // Prevent scrolling when overlay is open
    };

    // Handle closing the overlay
    const closeOverlay = (): void => {
        setSelectedImageIndex(null);
        document.body.style.overflow = 'auto'; // Re-enable scrolling
    };

    // Navigate to the previous image
    const goToPrevious = (): void => {
        setSelectedImageIndex((prevIndex) => (prevIndex === null ? null : prevIndex === 0 ? galleryImages.length - 1 : prevIndex - 1));
    };

    // Navigate to the next image
    const goToNext = (): void => {
        setSelectedImageIndex((prevIndex) => (prevIndex === null ? null : prevIndex === galleryImages.length - 1 ? 0 : prevIndex + 1));
    };

    // Handle keyboard navigation
    const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>): void => {
        if (selectedImageIndex === null) return;

        switch (e.key) {
            case 'ArrowLeft':
                goToPrevious();
                break;
            case 'ArrowRight':
                goToNext();
                break;
            case 'Escape':
                closeOverlay();
                break;
            default:
                break;
        }
    };

    // Guard clause - if there are no images, return empty div
    if (!galleryImages || galleryImages.length === 0) {
        return <div className="flex h-64 w-full items-center justify-center bg-gray-200">No images available</div>;
    }

    return (
        <div className={cn('w-full', className)} onKeyDown={handleKeyDown} tabIndex={0}>
            {/* Featured image (large top image) */}
            <div className="relative mb-2 h-64 w-full overflow-hidden md:h-96">
                <img
                    src={galleryImages[0].src || '/api/placeholder/800/500'}
                    alt={galleryImages[0].alt || 'Featured image'}
                    className="h-full w-full cursor-pointer rounded-md object-cover transition-opacity hover:opacity-95"
                    onClick={() => openOverlay(0)}
                />
                {galleryImages[0].badge && (
                    <div className="absolute top-2 left-2 bg-blue-800 px-2 py-1 text-xs font-bold text-white">{galleryImages[0].badge}</div>
                )}
                {images?.length && images[0].featured && (
                    <div className="absolute top-4 right-4">
                        <Badge className="px-2 py-1 text-xs">{trans('website.recommended')}</Badge>
                    </div>
                )}
            </div>

            {/* Thumbnail grid */}
            {galleryImages.length > 1 && (
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-5">
                    {galleryImages.slice(1).map((image, index) => (
                        <div key={index} className="relative h-24 overflow-hidden sm:h-32">
                            <img
                                src={image.src || '/api/placeholder/400/300'}
                                alt={image.alt || `Gallery image ${index + 2}`}
                                className="h-full w-full cursor-pointer rounded-md object-cover transition-opacity hover:opacity-95"
                                onClick={() => openOverlay(index + 1)}
                            />
                            {image.badge && (
                                <div className="absolute top-2 left-2 bg-blue-800 px-2 py-1 text-xs font-bold text-white">{image.badge}</div>
                            )}
                        </div>
                    ))}
                </div>
            )}

            {/* Overlay for enlarged image view */}
            {selectedImageIndex !== null && galleryImages[selectedImageIndex] && (
                <div className="bg-opacity-90 fixed inset-0 z-50 flex items-center justify-center bg-black">
                    {/* Close button */}
                    <button
                        onClick={closeOverlay}
                        className="bg-opacity-50 hover:bg-opacity-70 absolute top-4 right-4 cursor-pointer rounded-full bg-black p-2 text-white transition"
                        aria-label="Close"
                    >
                        <X size={24} />
                    </button>

                    {/* Previous button */}
                    <button
                        onClick={goToPrevious}
                        className="bg-opacity-50 hover:bg-opacity-70 absolute left-4 cursor-pointer rounded-full bg-black p-2 text-white transition"
                        aria-label="Previous image"
                    >
                        <ChevronLeft size={24} />
                    </button>

                    {/* Image container */}
                    <div className="flex h-5/6 w-11/12 max-w-4xl items-center justify-center">
                        <img
                            src={galleryImages[selectedImageIndex].src || '/api/placeholder/800/500'}
                            alt={galleryImages[selectedImageIndex].alt || `Gallery image ${selectedImageIndex + 1}`}
                            className="max-h-full max-w-full object-contain"
                        />
                    </div>

                    {/* Next button */}
                    <button
                        onClick={goToNext}
                        className="bg-opacity-50 hover:bg-opacity-70 absolute right-4 cursor-pointer rounded-full bg-black p-2 text-white transition"
                        aria-label="Next image"
                    >
                        <ChevronRight size={24} />
                    </button>

                    {/* Image counter */}
                    <div className="bg-opacity-50 absolute bottom-4 left-1/2 -translate-x-1/2 transform rounded-full bg-black px-3 py-1 text-white">
                        {selectedImageIndex + 1} / {galleryImages.length}
                    </div>
                </div>
            )}
        </div>
    );
}
