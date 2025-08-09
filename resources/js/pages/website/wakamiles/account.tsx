import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Footer from '@/components/website/footer';
import Heading from '@/components/website/heading';
import Navbar from '@/components/website/navbar';
import Section from '@/components/website/section';
import { cn } from '@/lib/utils';
import { Head } from '@inertiajs/react';
import { trans } from 'laravel-translator';
import { useState } from 'react';

const tabs = [
    {
        label: trans('website.myAccount'),
        value: 'myAccount',
    },
    {
        label: trans('website.earnMiles'),
        value: 'earnMiles',
    },
];

export default function Account() {
    const [activeTab, setActiveTab] = useState(tabs[0].value);
    // const [type, setType] = useState('initial');
    const [type, setType] = useState('manageEmailSubscription');

    return (
        <>
            <Head title={trans('website.wakamilesAccountTitle')}></Head>
            <header>
                <Navbar className="bg-theme-blue relative" />
            </header>

            <main className="mt-10 mb-8">
                <Heading heading={trans('website.wakamilesAccount')} />
                <div className="bg-theme-blue mt-8 h-32"></div>
                <div className="px-3 lg:px-0">
                    <div className="mx-auto -mt-20 max-w-5xl rounded-lg bg-white px-3 shadow lg:px-0">
                        <div className="flex items-center p-0">
                            <div className="w-1/2">
                                <div className="p-8">
                                    <h3 className="text-lg font-medium md:text-xl">Mr. John Smith</h3>
                                    <p className="pt-1 text-sm text-gray-500">
                                        <span>{trans('website.memberSince')}</span> January 2025
                                    </p>
                                </div>
                            </div>
                            <div className="w-1/2 border-l">
                                <div className="p-8">
                                    <h3 className="text-lg font-medium md:text-xl">{trans('website.wakamiles')}</h3>
                                    <p className="pt-1 text-sm text-gray-500">0</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-theme mx-auto mt-10 max-w-5xl rounded-md text-white">
                        <div className="w-full">
                            {/* Tabs */}
                            <div className="flex border-b">
                                {tabs.map((tab) => (
                                    <div key={tab.value} className="w-1/2">
                                        <button
                                            className={cn(
                                                'px-6 py-4 text-start text-base font-semibold text-white capitalize md:text-lg',
                                                activeTab === tab.value ? 'border-b-3 border-white' : '',
                                            )}
                                            onClick={() => setActiveTab(tab.value)}
                                        >
                                            {tab.label}
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {type === 'initial' && <ChooseOption setType={setType} />}
                    {type === 'personalDetails' && <PersonalDetails setType={setType} />}
                    {type === 'changeYourPassword' && <ChangePassword setType={setType} />}
                    {type === 'manageEmailSubscription' && <ManageEmailSubscription setType={setType} />}
                </div>
            </main>

            <Footer showPlanTrip={false} />
        </>
    );
}

function ChooseOption({ setType }: { setType: React.Dispatch<React.SetStateAction<string>> }) {
    return (
        <Section className="mx-auto mt-10 max-w-5xl rounded bg-white shadow-lg">
            <div className="flex flex-wrap items-center justify-center gap-5">
                <Button variant="outline" className="py-8 capitalize md:px-20" onClick={() => setType('personalDetails')}>
                    {trans('website.personalDetails')}
                </Button>
                <Button variant="outline" className="py-8 capitalize md:px-14" onClick={() => setType('changeYourPassword')}>
                    {trans('website.changeYourPassword')}
                </Button>
                <Button variant="outline" className="py-8 capitalize md:px-12" onClick={() => setType('manageEmailSubscription')}>
                    {trans('website.manageEmailSubscription')}
                </Button>
            </div>
        </Section>
    );
}

function PersonalDetails({ setType }: { setType: React.Dispatch<React.SetStateAction<string>> }) {
    return (
        <Section className="mx-auto mt-10 max-w-5xl">
            <Card>
                <CardContent>
                    <div className="flex items-center justify-between">
                        <Heading
                            heading={trans('website.personalDetails')}
                            headingClassName="md:text-lg xl:text-lg 2xl:text-lg mb-2"
                            isCenter={false}
                        />
                        <Button variant={'theme'} size={'sm'}>
                            {trans('website.editDetails')}
                        </Button>
                    </div>
                    <div className="mt-5 border-b pb-5">
                        <h3 className="text-lg font-medium capitalize">{trans('website.personalInformation')}</h3>
                        <div className="mt-3 flex flex-wrap items-center gap-8">
                            <div className="flex flex-col gap-1">
                                <h5 className="text-sm font-medium capitalize">{trans('website.firstName')}</h5>
                                <p className="text-theme-gray text-sm">Jon</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <h5 className="text-sm font-medium capitalize">{trans('website.lastName')}</h5>
                                <p className="text-theme-gray text-sm">Smith</p>
                            </div>
                            <div className="flex flex-col gap-1">
                                <h5 className="text-sm font-medium capitalize">{trans('website.dob')}</h5>
                                <p className="text-theme-gray text-sm">28 january 2000</p>
                            </div>
                        </div>
                    </div>
                    <div className="mt-5 border-b pb-5">
                        <h3 className="text-lg font-medium capitalize">{trans('website.emailInformation')}</h3>
                        <div className="mt-3 flex flex-wrap items-center gap-8">
                            <div className="flex flex-col gap-1">
                                <h5 className="text-sm font-medium capitalize">{trans('website.emailAddress')}</h5>
                                <p className="text-theme-gray text-sm">jonsmith@example.com</p>
                            </div>
                        </div>
                    </div>
                    <div className="mt-5 border-b pb-5">
                        <h3 className="text-lg font-medium capitalize">{trans('website.contactNumber')}</h3>
                        <div className="mt-3 flex flex-wrap items-center gap-8">
                            <div className="flex flex-col gap-1">
                                <h5 className="text-sm font-medium capitalize">{trans('website.phoneNumber')}</h5>
                                <p className="text-theme-gray text-sm">+1 726 276 276</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-5 text-center">
                        <Button variant={'theme'} className="px-10 capitalize" onClick={() => setType('initial')}>
                            {trans('website.back')}
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </Section>
    );
}

function ChangePassword({ setType }: { setType: React.Dispatch<React.SetStateAction<string>> }) {
    const [formData, setFormData] = useState({
        currentPassword: '',
        password: '',
        passwordConfirmation: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prevState) => ({
            ...prevState,
            [name]: value,
        }));
    };

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        // Add your form submission logic here

        setType('initial');
    };
    return (
        <Section className="mx-auto mt-10 max-w-5xl">
            <Card>
                <CardContent>
                    <Heading
                        heading={trans('website.changeYourPassword')}
                        headingClassName="md:text-lg xl:text-lg 2xl:text-lg mb-2"
                        isCenter={false}
                    />

                    <div className="mt-5 max-w-xl">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="flex flex-col gap-4">
                                <Input
                                    name="currentPassword"
                                    type="password"
                                    placeholder={trans('website.currentPassword')}
                                    value={formData.currentPassword}
                                    onChange={handleChange}
                                    className="h-10"
                                />
                                <Input
                                    name="password"
                                    type="password"
                                    placeholder={trans('website.newPassword')}
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="h-10"
                                />
                                <Input
                                    name="passwordConfirmation"
                                    type="password"
                                    placeholder={trans('website.conformNewPassword')}
                                    value={formData.passwordConfirmation}
                                    onChange={handleChange}
                                    className="h-10"
                                />
                            </div>
                            <div className="flex items-center gap-5">
                                <Button
                                    type="button"
                                    variant={'outline'}
                                    className="text-theme border-theme hover:bg-theme w-full hover:text-white"
                                    onClick={() => setType('initial')}
                                >
                                    {trans('website.cancel')}
                                </Button>
                                <Button type="submit" variant={'theme'} className="w-full">
                                    {trans('website.save')}
                                </Button>
                            </div>
                        </form>
                    </div>
                </CardContent>
            </Card>
        </Section>
    );
}

function ManageEmailSubscription({ setType }: { setType: React.Dispatch<React.SetStateAction<string>> }) {
    return (
        <Section className="mx-auto mt-10 max-w-5xl">
            <Card>
                <CardContent>
                    <Heading
                        heading={trans('website.manageEmailSubscription')}
                        description={trans('website.manageEmailSubscriptionDescription')}
                        isCenter={false}
                        headingClassName="md:text-lg xl:text-lg 2xl:text-lg mb-2"
                        descriptionClassName="md:text-sm pt-3"
                    />

                    <div className="mt-5 flex items-center gap-3">
                        <Checkbox id="terms" />
                        <Label
                            htmlFor="terms"
                            className="text-theme-gray text-sm leading-none font-normal peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                            {trans('website.getUpdates')}
                        </Label>
                    </div>

                    <div className="mt-5 flex items-center justify-end gap-5">
                        <Button
                            type="button"
                            variant={'outline'}
                            className="text-theme border-theme hover:bg-theme px-16 hover:text-white"
                            onClick={() => setType('initial')}
                        >
                            {trans('website.cancel')}
                        </Button>
                        <Button type="button" variant={'theme'} className="px-16" onClick={() => setType('initial')}>
                            {trans('website.save')}
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </Section>
    );
}
