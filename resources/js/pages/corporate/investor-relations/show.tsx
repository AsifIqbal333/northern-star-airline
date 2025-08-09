import BgGradient, { BgGradientFull } from '@/components/bg-gradient';
import GalleryDialog from '@/components/gallery-dialog';
import { Card, CardContent } from '@/components/ui/card';
import AppLayout from '@/layouts/app-layout';
import { investmentOpportunities } from '@/lib/data';
import { type BreadcrumbItem, type SharedData } from '@/types';
import { InvestmentOpportunity } from '@/types/global';
import { Head, usePage } from '@inertiajs/react';
import { useState } from 'react';

export default function Support() {
    const { id } = usePage<SharedData>().props;
    const investment = investmentOpportunities.find((item) => item.id === id) as InvestmentOpportunity;
    const [openGallery, setOpenGallery] = useState(false);

    const breadcrumbs: BreadcrumbItem[] = [
        {
            title: investment.title,
            href: route('corporate.investor-relations'),
        },
    ];

    const images = investment.images.map((image) => ({
        src: image,
        alt: investment.title,
        featured: false,
    }));

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={investment.title} />

            {/* flex h-full flex-1 flex-col gap-6  */}
            <div className="flex h-full flex-1 flex-col gap-6 p-4">
                <Card className="mx-auto w-full rounded-lg bg-white shadow-sm">
                    <CardContent className="">
                        <div
                            className="relative h-48 rounded bg-cover bg-center md:h-96"
                            style={{
                                backgroundImage: `url(${investment.images[0]})`,
                            }}
                        >
                            <BgGradient />
                            <div className="h-full p-1">
                                <div className="flex h-[80%] items-end justify-between p-1 md:h-full md:p-3">
                                    <div className="z-999 text-white">
                                        <h3 className="text-base font-medium capitalize md:text-lg lg:text-xl">{investment.title}</h3>
                                        <p className="mt-2 text-sm font-normal">{investment.description}</p>
                                    </div>
                                    <div className="relative z-999 cursor-pointer" onClick={() => setOpenGallery(true)}>
                                        <img src={investment.images[1]} alt={investment.title} className="h-12 w-12 rounded-lg" />
                                        <BgGradientFull />
                                        <span className="absolute inset-4 z-9999 text-xs text-white">{investment.images.slice(1).length}+</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <p className="text-theme-gray/80 pt-5 pb-5 text-sm">
                            Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic
                            planning, operational excellence, and unwavering commitment to our customers. This success highlights our continuous
                            efforts to innovate and expand in a competitive market.
                        </p>
                        <hr className="" />
                        <div className="grid gap-2 pt-5">
                            <h3 className="text-theme-gray text-sm font-semibold capitalize">Looking Ahead: Future Growth Plans</h3>
                            <p className="text-theme-gray/80 pb-5 text-sm">
                                Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic
                                planning, operational excellence, and unwavering commitment to our customers. This success highlights our continuous
                                efforts to innovate and expand in a competitive market.
                            </p>
                        </div>
                        <hr className="" />
                        <div className="grid gap-2 pt-5">
                            <h3 className="text-theme-gray text-sm font-semibold capitalize">Looking Ahead: Future Growth Plans</h3>
                            <p className="text-theme-gray/80 pb-5 text-sm">
                                Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic
                                planning, operational excellence, and unwavering commitment to our customers. This success highlights our continuous
                                efforts to innovate and expand in a competitive market.
                            </p>
                        </div>

                        <hr className="" />
                        <div className="grid gap-2 pt-5">
                            <h3 className="text-theme-gray text-sm font-semibold capitalize">Looking Ahead: Future Growth Plans</h3>
                            <p className="text-theme-gray/80 pb-5 text-sm">
                                Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic
                                planning, operational excellence, and unwavering commitment to our customers. This success highlights our continuous
                                efforts to innovate and expand in a competitive market.
                            </p>
                        </div>

                        <hr className="" />
                        <div className="grid gap-2 pt-5">
                            <h3 className="text-theme-gray text-sm font-semibold capitalize">Looking Ahead: Future Growth Plans</h3>
                            <p className="text-theme-gray/80 pb-5 text-sm">
                                Our company is proud to announce an impressive 30% year-over-year (YOY) growth, a milestone achieved through strategic
                                planning, operational excellence, and unwavering commitment to our customers. This success highlights our continuous
                                efforts to innovate and expand in a competitive market.
                            </p>
                        </div>

                        <hr className="" />
                        <div className="grid gap-2 pt-5">
                            <h3 className="text-theme-gray text-sm font-semibold capitalize">Conclusion</h3>
                            <p className="text-theme-gray/80 pb-5 text-sm">
                                Our renewable energy investments have not only yielded outstanding financial returns but also contributed to a greener
                                and more sustainable future. We remain dedicated to pioneering innovative solutions in the clean energy sector.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            <GalleryDialog files={images} isOpen={openGallery} onClose={() => setOpenGallery(false)} />
        </AppLayout>
    );
}
