import { LogoutSVG, LogoutUPSVG } from '@/components/svgs';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useMobileNavigation } from '@/hooks/use-mobile-navigation';
import { cn } from '@/lib/utils';
import { Link } from '@inertiajs/react';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';

export default function Logout({ className, position = 'sidebar' }: { className?: string; position?: 'sidebar' | 'header' }) {
    const cleanup = useMobileNavigation();

    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant={'ghost'} className={cn('flex w-full items-center justify-start text-white has-[>svg]:px-2', className)}>
                    <LogoutSVG />
                    <span className={cn(position === 'header' ? 'ml-2' : '')}>Logout</span>
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <VisuallyHidden>
                    <DialogTitle>Logout</DialogTitle>
                    <DialogDescription>Logout from the dashboard</DialogDescription>
                </VisuallyHidden>
                <div className="flex flex-col items-center gap-3">
                    <LogoutUPSVG width={150} height={150} />
                    <h3 className="text-lg font-semibold md:text-xl lg:text-2xl">Logout!</h3>
                    <p className="text-center">Do you really want to logout. We are always waiting for your next visit.</p>
                </div>
                <div className="flex items-center justify-between">
                    <DialogClose asChild>
                        <Button type="button" variant="outline-theme" className="px-10">
                            Close
                        </Button>
                    </DialogClose>
                    <Link
                        className="bg-theme hover:bg-theme/80 focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive inline-flex h-9 cursor-pointer items-center justify-center gap-2 rounded-md px-10 text-sm font-medium whitespace-nowrap text-white transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4"
                        method="post"
                        href={route('logout')}
                        as="button"
                        onClick={cleanup}
                    >
                        Log out
                    </Link>
                </div>
            </DialogContent>
        </Dialog>
    );
}
