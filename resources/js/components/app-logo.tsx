import { Link } from '@inertiajs/react';

export default function AppLogo() {
    return (
        <Link className="flex items-center justify-center" href={route('home')}>
            <img src="/logo.png" alt="Logo" className="h-16 w-auto rounded bg-white p-1 md:h-20" />
        </Link>
    );
}
