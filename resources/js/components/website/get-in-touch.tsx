import { trans } from 'laravel-translator';
import { LucideIcon, Mail, MapPin, MessageCircle, Phone, UserRound } from 'lucide-react';
import ContactUs from './contact-us';
import Heading from './heading';

export default function GetInTouch() {
    return (
        <>
            <Heading heading={trans('landing.getInTouch')} />

            <div className="mt-5 space-y-4">
                <div className="border-theme h-full flex-1 border-l-2 pl-3">
                    <p className="text-theme-gray text-base font-normal">{trans('landing.getInTouchDesc1')}</p>
                </div>
                <div className="border-theme h-full flex-1 border-l-2 pl-3">
                    <p className="text-theme-gray text-base font-normal">{trans('landing.getInTouchDesc2')}</p>
                </div>
                <div className="border-theme h-full flex-1 border-l-2 pl-3">
                    <p className="text-theme-gray text-base font-normal">{trans('landing.getInTouchDesc3')}</p>
                </div>
                <div className="border-theme h-full flex-1 border-l-2 pl-3">
                    <p className="text-theme-gray text-base font-normal">{trans('landing.getInTouchDesc4')}</p>
                </div>
            </div>

            <div className="mt-10 grid gap-8 md:grid-cols-3">
                <ContactUs />
                <div className="overflow-hidden rounded-lg">
                    <img
                        src="/images/442e64a7e7fa19c0a48c7765d93450da.png"
                        alt="Customer support representative"
                        className="h-full w-full object-cover"
                    />
                </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
                <InfoCard
                    Icon={MapPin}
                    title={trans('landing.card1Title')}
                    description={trans('landing.card1Desc')}
                    lists={[trans('landing.card1Item1'), trans('landing.card1Item2')]}
                />

                <InfoCard Icon={MessageCircle} title={trans('landing.card2Title')} description={trans('landing.card2Desc')} />

                <InfoCard
                    Icon={UserRound}
                    title={trans('landing.card3Title')}
                    description={trans('landing.card3Desc')}
                    description2={trans('landing.card3DescExtra')}
                />

                <InfoCard
                    Icon={Phone}
                    title={trans('landing.card4Title')}
                    description={trans('landing.card4Desc')}
                    lists={[trans('landing.card4Item1'), trans('landing.card4Item2'), trans('landing.card4Item3')]}
                />

                <InfoCard
                    Icon={Mail}
                    title={trans('landing.card5Title')}
                    description={trans('landing.card5Desc')}
                    description2={trans('landing.card5DescExtra')}
                />
            </div>
        </>
    );
}

function InfoCard({
    Icon,
    title,
    description,
    description2,
    lists,
}: {
    Icon: LucideIcon;
    title: string;
    description: string;
    description2?: string;
    lists?: string[];
}) {
    return (
        <div className="rounded-lg border border-yellow-200 p-6 text-center">
            <div className="mb-4 flex justify-center">
                <Icon />
            </div>
            <h3 className="text-theme mb-2 text-xl font-semibold capitalize">{title}</h3>
            <p className="text-sm text-gray-600">{description}</p>
            {description2 && <p className="mt-1 text-sm text-gray-600">{description2}</p>}
            {lists && (
                <ul className="mt-2 list-inside space-y-1 text-sm text-gray-600">
                    {lists.map((item) => {
                        const splitItem = item.split(':');
                        if (splitItem.length == 1) {
                            return <li key={item}>{item}</li>;
                        } else {
                            return (
                                <li key={item}>
                                    <strong>{splitItem[0]}</strong>:{splitItem[1]}
                                </li>
                            );
                        }
                    })}
                </ul>
            )}
        </div>
    );
}
