import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';
import { MoveUpRight } from 'lucide-react';

export default function CircleLink({ link, className }: { link: string; className?: string }) {
    return (
        <div className={cn('bg-theme z-999 h-8 w-8 cursor-pointer rounded-full', className)}>
            <Link href={route(link)} className="flex h-full items-center justify-center">
                <MoveUpRight width={18} className="z-higher text-white" />
            </Link>
        </div>
    );
}
