import Logo from '@/components/logo';
import { type PropsWithChildren } from 'react';

interface AuthLayoutProps {
    name?: string;
    title?: string;
    description?: string;
}

export default function AuthSimpleLayout({ children, title, description }: PropsWithChildren<AuthLayoutProps>) {
    return (
        <div className="bg-background flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
            <div className="border-theme-blue w-full max-w-lg rounded-lg border-2 px-10 py-5">
                <div className="flex flex-col gap-8">
                    <div className="flex items-center justify-center gap-4">
                        <Logo />

                        <div className="space-y-2">
                            <h1 className="text-xl font-medium capitalize">{title}</h1>
                            <p className="text-muted-foreground text-center text-sm">{description}</p>
                        </div>
                    </div>
                    {children}
                </div>
            </div>
        </div>
    );
}
