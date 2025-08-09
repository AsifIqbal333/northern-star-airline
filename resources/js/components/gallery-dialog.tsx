import { cn } from '@/lib/utils';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { KeyboardEvent, useEffect, useState } from 'react';

// Define interfaces for type safety
interface FileItem {
    src: string;
    alt: string;
    badge?: string;
    featured?: boolean;
}

interface PageProps {
    files?: FileItem[];
    className?: string;
    isOpen: boolean;
    onClose: () => void;
}

export default function GalleryDialog({ files, className, isOpen, onClose }: PageProps) {
    // Default images for the gallery
    const defaultImages: FileItem[] = [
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
    const galleryFiles: FileItem[] = Array.isArray(files) && files.length > 0 ? files : defaultImages;

    const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

    useEffect(() => {
        if (isOpen) {
            openOverlay(0);
        }
    }, [isOpen]);

    // Handle opening the overlay with the clicked image
    const openOverlay = (index: number): void => {
        setSelectedImageIndex(index);
        document.body.style.overflow = 'hidden'; // Prevent scrolling when overlay is open
    };

    // Handle closing the overlay
    const closeOverlay = (): void => {
        setSelectedImageIndex(null);
        document.body.style.overflow = 'auto'; // Re-enable scrolling
        onClose();
    };

    // Navigate to the previous image
    const goToPrevious = (): void => {
        setSelectedImageIndex((prevIndex) => (prevIndex === null ? null : prevIndex === 0 ? galleryFiles.length - 1 : prevIndex - 1));
    };

    // Navigate to the next image
    const goToNext = (): void => {
        setSelectedImageIndex((prevIndex) => (prevIndex === null ? null : prevIndex === galleryFiles.length - 1 ? 0 : prevIndex + 1));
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
    if (!galleryFiles || galleryFiles.length === 0) {
        return <div className="flex h-64 w-full items-center justify-center bg-gray-200">No images available</div>;
    }

    return (
        <div className={cn('z-99999 w-full', className)} onKeyDown={handleKeyDown} tabIndex={0}>
            {/* Overlay for enlarged image view */}
            {selectedImageIndex !== null && galleryFiles[selectedImageIndex] && (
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
                            src={galleryFiles[selectedImageIndex].src || '/api/placeholder/800/500'}
                            alt={galleryFiles[selectedImageIndex].alt || `Gallery image ${selectedImageIndex + 1}`}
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
                        {selectedImageIndex + 1} / {galleryFiles.length}
                    </div>
                </div>
            )}
        </div>
    );
}
