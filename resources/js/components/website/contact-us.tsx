import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { trans } from 'laravel-translator';
import { useState } from 'react';

export default function ContactUs() {
    const [formData, setFormData] = useState({
        fullName: '',
        phone: '',
        email: '',
        address: '',
        message: '',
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
    };
    return (
        <div className="col-span-1 space-y-4 md:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Input name="fullName" placeholder={trans('landing.fullName')} value={formData.fullName} onChange={handleChange} />
                    <Input name="phone" placeholder={trans('landing.phoneNumber')} value={formData.phone} onChange={handleChange} />
                </div>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <Input name="email" type="email" placeholder={trans('landing.emailAddress')} value={formData.email} onChange={handleChange} />
                    <Input name="address" placeholder={trans('landing.address')} value={formData.address} onChange={handleChange} />
                </div>
                <Textarea
                    name="message"
                    placeholder={trans('landing.message')}
                    className="min-h-32"
                    value={formData.message}
                    onChange={handleChange}
                />
                <Button type="submit" className="w-full bg-yellow-500 py-6 text-white hover:bg-yellow-600">
                    {trans('landing.submit')}
                </Button>
            </form>
        </div>
    );
}
