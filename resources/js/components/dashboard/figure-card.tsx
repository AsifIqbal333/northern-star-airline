import { cn } from '@/lib/utils';

interface PageProps {
    title: string;
    description?: string;
    figure: string;
    className?: string;
}
export default function FigureCard({ title, description, figure, className }: PageProps) {
    return (
        <div className={cn('rounded-lg p-4', className)}>
            {description ? (
                <div className="flex flex-col items-start gap-4">
                    <div>
                        <h5 className="text-theme-blue text-sm font-medium capitalize">{title}</h5>
                        {description && <p className="text-theme-blue/80 text-sm">{description}</p>}
                    </div>
                    <h5 className="text-theme-blue text-base font-semibold">{figure}</h5>
                </div>
            ) : (
                <div className="flex flex-col items-center gap-3">
                    <h5 className="text-theme-blue text-base font-semibold">{figure}</h5>
                    <h5 className="text-theme-blue text-sm font-medium capitalize">{title}</h5>
                </div>
            )}
        </div>
    );
}
