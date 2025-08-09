import { cn } from '@/lib/utils';

export default function BgGradient({ className }: { className?: string }) {
    return (
        <div className={cn('absolute right-0 bottom-0 left-0 z-10 h-20 rounded-b bg-gradient-to-t from-black/80 to-transparent', className)}></div>
    );
}

export function BgGradientFull({ className }: { className?: string }) {
    return <div className={cn('absolute inset-0 z-10 bg-black/10', className)}></div>;
}
