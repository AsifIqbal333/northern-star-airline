import { cn } from '@/lib/utils';
import { CorporateArticleSection } from '@/types/database';

export default function ContentBlock({ section, className }: { section: CorporateArticleSection; className?: string }) {
    return (
        <div className={cn('grid gap-1 pt-5', className)}>
            {section.image && <img src={section.image} alt={section.heading} className="mx-auto h-80 rounded" />}

            <h3 className="text-theme-gray mt-4 text-sm font-semibold capitalize">{section.heading}</h3>
            <p className="text-theme-gray/80 pb-5 text-sm">{section.content}</p>
        </div>
    );
}
