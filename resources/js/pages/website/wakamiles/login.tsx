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
        email: '',
        password: '',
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

            <main className="mx-auto mt-10 mb-8 max-w-2xl px-3 lg:px-0">
                <Section className="py-0">
                    <Heading heading={trans('website.joinWakamilesTitle')} />

                    <div className="col-span-1 mt-10 space-y-4 md:col-span-2">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="flex flex-col gap-4">
                                <Input
                                    name="email"
                                    type="email"
                                    placeholder={trans('website.emailAddress')}
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="h-10"
                                />
                                <Input
                                    name="email"
                                    type="email"
                                    placeholder={trans('website.password')}
                                    value={formData.password}
                                    onChange={handleChange}
                                    className="h-10"
                                />
                            </div>

                            <Button type="submit" className="w-full bg-yellow-500 py-6 text-white hover:bg-yellow-600">
                                {trans('website.login')}
                            </Button>

                            <div className="text-center text-sm">
                                {trans('website.doNotHaveAccount')} {trans('website.click')}{' '}
                                <Link href={route('wakamiles.register')} className="text-theme">
                                    {trans('website.here')}
                                </Link>{' '}
                                {trans('website.toResgiter')}
                            </div>
                        </form>
                    </div>
                </Section>
            </main>

            <Footer showPlanTrip={false} />
        </>
    );
}
