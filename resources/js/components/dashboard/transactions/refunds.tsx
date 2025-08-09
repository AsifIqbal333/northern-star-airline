import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { RefundRequest } from '@/types/global';
import { Link } from '@inertiajs/react';
import { Star } from 'lucide-react';

interface PageProps {
    refundRequests: RefundRequest[];
}

export default function Refunds({ refundRequests }: PageProps) {
    return (
        <Card>
            <CardHeader className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-col gap-1">
                        <h3 className="text-theme-gray text-lg font-medium capitalize">Customer Refund Request</h3>
                        <Link href="#" className="text-theme capitalize">
                            view all
                        </Link>
                    </div>
                    <Button variant={'theme'} className="capitalize">
                        Download report
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="flex flex-wrap items-center gap-5">
                    {refundRequests.map((item) => (
                        <RefundCard key={item.id} item={item} />
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}

function RefundCard({ item }: { item: RefundRequest }) {
    return (
        <Card className="bg-theme-purple min-w-60 border-0">
            <CardContent className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                    <img src={item.user.avatar} alt={item.user.name} className="h-10 w-10 rounded-full object-contain" />
                    <div className="">
                        <h5 className="text-sm font-medium capitalize">{item.user.name}</h5>
                        <span className="flex items-center gap-2 text-sm text-yellow-400">
                            <Star size={16} className="" />
                            {item.user.rating}
                        </span>
                    </div>
                </div>
                <p className="text-muted-foreground text-sm">{item.reason}</p>
                <Button variant={'outline-theme'} className="bg-transparent capitalize">
                    respond
                </Button>
            </CardContent>
        </Card>
    );
}
