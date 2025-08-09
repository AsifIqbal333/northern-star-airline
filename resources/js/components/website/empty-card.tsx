import { cn } from '@/lib/utils';
import { Button } from '../ui/button';

interface EmptyCardProps {
    title?: string;
    description?: string;
    icon?: string;
    actionText?: string;
    onAction?: () => void;
    className?: string;
}
export default function EmptyCard({
    title = 'No data available',
    description = "There's nothing to show here right now.",
    icon = '📄',
    actionText,
    onAction,
    className,
}: EmptyCardProps) {
    return (
        <div className={cn('rounded-lg border border-gray-200 bg-white p-8 text-center shadow-sm', className)}>
            <div className="flex flex-col items-center space-y-4">
                {/* Icon */}
                <div className="mb-2 text-4xl text-gray-400">{icon}</div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-gray-900">{title}</h3>

                {/* Description */}
                <p className="max-w-sm text-sm text-gray-500">{description}</p>

                {/* Optional Action Button */}
                {actionText && onAction && (
                    <Button onClick={onAction} variant={'theme'}>
                        {actionText}
                    </Button>
                )}
            </div>
        </div>
    );
}
