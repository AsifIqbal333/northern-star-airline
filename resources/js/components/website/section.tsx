import { cn } from '@/lib/utils';

export default function Section({
    children,
    className,
    id,
}: Readonly<{
    children: React.ReactNode;
    className?: string;
    id?: string;
}>) {
    return (
        <section id={id} className={cn('py-8 md:px-10', className)}>
            {children}
        </section>
    );
}
