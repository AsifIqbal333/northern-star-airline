import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { JSX } from 'react';

interface PageProps {
    contentEn: JSX.Element;
    contentTi: JSX.Element;
}

export default function LanguageTabs({ contentEn, contentTi }: PageProps) {
    return (
        <Tabs defaultValue="en" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="en">English</TabsTrigger>
                <TabsTrigger value="tig">Tigrinya</TabsTrigger>
            </TabsList>
            <TabsContent value="en" className="mt-3">
                {contentEn}
            </TabsContent>
            <TabsContent value="tig" className="mt-3">
                {contentTi}
            </TabsContent>
        </Tabs>
    );
}
