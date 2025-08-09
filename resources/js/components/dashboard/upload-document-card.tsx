import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { CorporateDocument } from '@/types/database';
import { VisuallyHidden } from '@radix-ui/react-visually-hidden';
import { useState } from 'react';

export default function UploadDocumentCard({ document }: { document: CorporateDocument }) {
    const [open, setOpen] = useState(false);
    return (
        <>
            <div className="bg-theme-purple-light flex flex-col gap-3 rounded-lg p-4">
                <h3 className="text-sm font-medium">{document.title}</h3>
                <p className="text-xs text-gray-500">{document.description.substring(0, 100)}...</p>
                <Button variant={'theme'} onClick={() => setOpen(true)}>
                    View
                </Button>
                <a href={document.file} download>
                    <Button variant={'outline-theme'} className="w-full">
                        Download
                    </Button>
                </a>
            </div>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="">
                    <DialogHeader>
                        <DialogTitle className="capitalize">{document.title}</DialogTitle>
                        <VisuallyHidden>
                            <DialogDescription>Preview the document</DialogDescription>
                        </VisuallyHidden>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                        <p>{document.description}</p>
                    </div>
                    <DialogFooter>
                        <a href={document.file} download>
                            <Button variant={'theme'} size={'sm'} className="px-8">
                                Download PDF
                            </Button>
                        </a>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </>
    );
}
