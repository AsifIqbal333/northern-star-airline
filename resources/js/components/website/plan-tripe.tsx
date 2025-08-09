import { Button } from '@/components/ui/button';
import { trans } from 'laravel-translator';
import Section from './section';

export default function PlanTrip() {
    return (
        <Section className="bg-theme-blue border-b text-center">
            <div className="mx-auto flex max-w-2xl flex-col items-center justify-center gap-5 p-5">
                <h3 className="text-lg font-semibold text-white capitalize md:text-xl xl:text-2xl 2xl:text-3xl">
                    {trans('website.planYourTripToTigraiWithEase')}
                </h3>
                <p className={`text-sm font-normal text-white`}>{trans('website.planYourTripToTigraiWithEaseDescription')}</p>
                <Button variant="theme" className="capitalize">
                    {trans('website.planYourTripNow')}
                </Button>
            </div>
        </Section>
    );
}
