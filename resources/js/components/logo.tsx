import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';

export default function Logo({ className }: { className?: string }) {
    // return <img src="/logo.png" alt="Logo" className={cn('h-12 w-auto', className)} />;
    return (
        <Link className="rounded bg-white p-1" href={route('home')}>
            <img src="/logo.png" alt="Logo" className={cn('h-10 w-auto md:h-12', className)} />
        </Link>
    );
}
