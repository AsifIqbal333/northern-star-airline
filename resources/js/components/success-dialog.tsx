import { CheckmarkCircleSVG } from '@/components/svgs';
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';

interface PageProps {
    open: boolean;
    onClose: (open: boolean) => void;
    className?: string;
    title: string;
    description?: string;
    btnText?: string;
}
export default function SuccessDialog({ open, onClose, title, description, btnText = 'Continue' }: PageProps) {
    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[425px]">
                <VisuallyHidden>
                    <DialogTitle>Success Dialog</DialogTitle>
                    <DialogDescription>This is showing success message</DialogDescription>
                </VisuallyHidden>
                <div className="flex flex-col items-center justify-center gap-3">
                    <CheckmarkCircleSVG width={110} height={110} />
                    <h3 className="text-center text-base font-semibold md:text-lg lg:text-xl">{title}</h3>
                    {description && <p className="text-center">{description}</p>}
                </div>
                <div className="flex items-center justify-between">
                    <DialogClose asChild>
                        <Button type="button" variant="theme" className="w-full">
                            {btnText}
                        </Button>
                    </DialogClose>
                    {/* <Link
                        className="bg-theme hover:bg-theme/80 focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive inline-flex h-9 cursor-pointer items-center justify-center gap-2 rounded-md px-10 text-sm font-medium whitespace-nowrap text-white transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 w-full"
                        method="post"
                        href={route('logout')}
                        as="button"
                    >
                        {btnText}
                    </Link> */}
                </div>
            </DialogContent>
        </Dialog>
    );
}
