import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { type SharedData } from '@/types';
import { router, usePage } from '@inertiajs/react';
import { setLocale } from 'laravel-translator';
import { useState } from 'react';

type LanguageSupport = 'en' | 'ti';

export default function LanguageSelector() {
    const { locale } = usePage<SharedData>().props;

    const [langauge, setLangauge] = useState<LanguageSupport>(locale as LanguageSupport);

    const handleChangeLanguage = (value: LanguageSupport) => {
        setLangauge(value);

        setLocale(value);

        // Submit form via Inertia router
        router.post(
            route('locale.update'),
            {
                locale: value,
            },
            {
                preserveScroll: true,
                preserveState: true,
            },
        );
    };

    return (
        <Select defaultValue={langauge} onValueChange={handleChangeLanguage}>
            <SelectTrigger className="w-[150px] bg-white outline-none">
                <SelectValue placeholder="Select Language" />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    <SelectItem value="en">English</SelectItem>
                    <SelectItem value="ti">Tigrinya</SelectItem>
                </SelectGroup>
            </SelectContent>
        </Select>
    );
}
