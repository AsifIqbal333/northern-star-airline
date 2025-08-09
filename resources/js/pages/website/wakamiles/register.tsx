import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import Footer from '@/components/website/footer';
import Heading from '@/components/website/heading';
import Navbar from '@/components/website/navbar';
import Section from '@/components/website/section';
import { Head, Link, router } from '@inertiajs/react';
import { trans } from 'laravel-translator';
import { useState } from 'react';

export default function Account() {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        phone: '',
        email: '',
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

        router.visit(route('wakamiles.account'));
    };

    return (
        <>
            <Head title={trans('website.joinWakamilesTitle')}></Head>
            <header>
                <Navbar className="bg-theme-blue relative" />
            </header>

            <main className="mx-auto mt-10 mb-8 max-w-4xl px-3 lg:px-0">
                <Section className="py-0">
                    <Heading heading={trans('website.joinWakamileProgramm')} />

                    <div className="col-span-1 mt-10 space-y-4 md:col-span-2">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <Input
                                    name="fullName"
                                    placeholder={trans('website.firstName')}
                                    value={formData.firstName}
                                    onChange={handleChange}
                                    className="h-10"
                                />
                                <Input
                                    name="phone"
                                    placeholder={trans('website.lastName')}
                                    value={formData.lastName}
                                    onChange={handleChange}
                                    className="h-10"
                                />
                            </div>
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <Input
                                    name="email"
                                    type="email"
                                    placeholder={trans('website.emailAddress')}
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="h-10"
                                />
                                <Input
                                    name="phone"
                                    placeholder={trans('website.phoneNumber')}
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="h-10"
                                />
                            </div>
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                                <Input
                                    name="email"
                                    type="email"
                                    placeholder={trans('website.password')}
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="h-10"
                                />
                                <Input
                                    name="phone"
                                    placeholder={trans('website.confirmPassword')}
                                    value={formData.passwordConfirmation}
                                    onChange={handleChange}
                                    className="h-10"
                                />
                            </div>
                            <Button type="submit" className="w-full bg-yellow-500 py-6 text-white hover:bg-yellow-600">
                                {trans('website.createAccount')}
                            </Button>

                            <div className="text-center text-sm">
                                {trans('website.doNotHaveAccount')} {trans('website.click')}{' '}
                                <Link href={route('wakamiles.login')} className="text-theme">
                                    {trans('website.here')}
                                </Link>{' '}
                                {trans('website.toLogin')}
                            </div>
                        </form>
                    </div>
                </Section>
            </main>

            <Footer showPlanTrip={false} />
        </>
    );
}
