import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { CorporateArticle } from '@/types/database';
import CommunicationCard from '../communication-card';

export default function Communications({ articles, className }: { articles: CorporateArticle[]; className?: string }) {
    return (
        <Card className={cn('mx-auto w-full rounded-lg bg-white shadow-sm', className)}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
                <div>
                    <CardTitle className="text-theme-gray text-lg font-semibold capitalize md:text-xl">shareholder communications</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 md:grid-cols-4">
                    {articles.map((communication) => (
                        <CommunicationCard key={communication.id} communication={communication} />
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
