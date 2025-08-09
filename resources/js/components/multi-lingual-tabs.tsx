import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { DefaultLanguages } from '@/types';
import React from 'react';

// Types
export interface Language {
    code: DefaultLanguages;
    label: string;
}

export interface MultilingualData {
    [key: string]: string;
}

interface MultilingualTabsProps {
    /**
     * Array of supported languages
     */
    languages?: Language[];
    /**
     * Current values for each language
     */
    values: MultilingualData;
    /**
     * Function called when a value changes
     */
    onChange: (langCode: DefaultLanguages, value: string) => void;
    /**
     * Render function for each tab content
     */
    renderContent: (langCode: DefaultLanguages, value: string, onChange: (value: string) => void) => React.ReactNode;
    /**
     * Default active tab (language code)
     */
    defaultValue?: string;
    /**
     * Additional CSS classes for the tabs container
     */
    className?: string;
    /**
     * Additional CSS classes for the tabs list
     */
    tabsListClassName?: string;
    /**
     * Additional CSS classes for each tab content
     */
    tabContentClassName?: string;
    /**
     * Whether the tabs should take full width
     */
    fullWidth?: boolean;
}

// Default languages - can be customized per project
const DEFAULT_LANGUAGES: Language[] = [
    { code: 'en', label: 'English' },
    { code: 'ti', label: 'Tigrinya' },
];

const MultilingualTabs: React.FC<MultilingualTabsProps> = ({
    languages = DEFAULT_LANGUAGES,
    values,
    onChange,
    renderContent,
    defaultValue,
    className = '',
    tabsListClassName = '',
    tabContentClassName = 'mt-3',
    fullWidth = true,
}) => {
    const activeDefault = defaultValue || languages[0]?.code || 'en';

    const handleValueChange = (langCode: DefaultLanguages, newValue: string) => {
        onChange(langCode, newValue);
    };

    return (
        <Tabs defaultValue={activeDefault} className={`w-full ${className}`}>
            <TabsList
                className={`${fullWidth ? 'grid w-full' : ''} ${tabsListClassName}`}
                style={fullWidth ? { gridTemplateColumns: `repeat(${languages.length}, 1fr)` } : undefined}
            >
                {languages.map((lang) => (
                    <TabsTrigger key={lang.code} value={lang.code}>
                        {lang.label}
                    </TabsTrigger>
                ))}
            </TabsList>

            {languages.map((lang) => (
                <TabsContent key={lang.code} value={lang.code} className={tabContentClassName}>
                    {renderContent(lang.code, values[lang.code] || '', (newValue) => handleValueChange(lang.code, newValue))}
                </TabsContent>
            ))}
        </Tabs>
    );
};

export default MultilingualTabs;
