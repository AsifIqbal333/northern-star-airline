import { cn } from '@/lib/utils';

export default function Heading({
    heading,
    description,
    isCenter = true,
    className,
    headingClassName,
    descriptionClassName,
}: {
    heading: string;
    description?: string;
    isCenter?: boolean;
    className?: string;
    headingClassName?: string;
    descriptionClassName?: string;
}) {
    return (
        // {`${isCenter ? 'mx-auto max-w-2xl text-center' : ''} ${className}`}
        <div className={cn(isCenter ? 'mx-auto max-w-2xl text-center' : '', className)}>
            <h3 className={cn('text-theme-blue mb-3 text-lg font-semibold capitalize md:text-xl xl:text-2xl 2xl:text-3xl', headingClassName)}>
                {heading}
            </h3>
            <hr className={`bg-theme h-[5px] w-16 ${isCenter ? 'mx-auto' : ''}`} />
            {description && (
                <p className={cn('text-theme-gray pt-4 text-sm font-normal md:text-base', isCenter ? 'text-center' : '', descriptionClassName)}>
                    {description}
                </p>
            )}
        </div>
    );
}
