import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/lib/utils';

export default function StatCard({ value, description, className }: { value: string | number; description: string; className?: string }) {
    return (
        <Card className={cn('border-0', className)}>
            <CardContent>
                <div className="flex flex-col items-center gap-1.5">
                    <h3 className="text-lg font-semibold">{value}</h3>
                    <p className="text-sm font-medium capitalize">{description}</p>
                </div>
            </CardContent>
        </Card>
    );
}
