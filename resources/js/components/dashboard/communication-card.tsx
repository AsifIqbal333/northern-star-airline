import { CorporateArticle } from '@/types/database';
import { Link } from '@inertiajs/react';

export default function CommunicationCard({ communication }: { communication: CorporateArticle }) {
    return (
        <div className="bg-theme-purple-light flex flex-col gap-3 rounded-lg p-4">
            <h3 className="text-base font-medium capitalize">{communication.title}</h3>
            <p className="text-xs text-gray-500">{communication.description}</p>
            <Link href={route('corporate.communications.show', communication.slug)} className="text-theme font-medium">
                Read more
            </Link>
        </div>
    );
}
