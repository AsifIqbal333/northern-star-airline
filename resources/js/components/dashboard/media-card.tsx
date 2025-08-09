import BgGradient, { BgGradientFull } from '@/components/bg-gradient';
import GalleryDialog from '@/components/gallery-dialog';
import { CorporateArticle } from '@/types/database';
import { useState } from 'react';

export default function MediaCard({ item }: { item: CorporateArticle }) {
    const [openGallery, setOpenGallery] = useState(false);

    const images = item.featureImages.map((image) => ({
        src: image,
        alt: item.title,
        featured: false,
    }));

    const showGallery = images.length > 0;

    return (
        <>
            <div
                className="relative h-48 rounded bg-cover bg-center md:h-96"
                style={{
                    backgroundImage: `url(${item.thumbnail})`,
                }}
            >
                <BgGradient />
                <div className="h-full p-1">
                    <div className="flex h-[80%] items-end justify-between p-1 md:h-full md:p-3">
                        <div className="z-999 text-white">
                            <h3 className="text-base font-medium capitalize md:text-lg lg:text-xl">{item.title}</h3>
                            {/* {!showGallery && <p className="mt-2 text-sm font-normal">{item.description}</p>} */}
                            <p className="mt-2 text-sm font-normal">{item.description}</p>
                        </div>
                        {showGallery && (
                            <div className="relative z-999 cursor-pointer" onClick={() => setOpenGallery(true)}>
                                <img src={item.featureImages[0]} alt={item.title} className="h-12 w-12 rounded-lg" />
                                <BgGradientFull />
                                <span className="absolute inset-4 z-9999 text-xs text-white">{item.featureImages.slice(1).length}+</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <p className="text-theme-gray/80 pt-5 pb-5 text-sm">{item.excerpt}</p>

            {showGallery && <GalleryDialog files={images} isOpen={openGallery} onClose={() => setOpenGallery(false)} />}
        </>
    );
}
