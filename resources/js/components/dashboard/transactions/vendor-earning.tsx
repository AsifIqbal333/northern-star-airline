import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { DataTable } from '@/components/ui/data-table';
import { Transaction } from '@/types/global';
import { columns } from './columns';

interface PageProps {
    transactions: Transaction[];
}

export default function VendorEarning({ transactions }: PageProps) {
    return (
        <Card>
            <CardHeader className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-theme-gray mb-0.5 text-lg font-medium capitalize">Vendor Earing & Payout history</h3>
                    <Button variant={'theme'} className="capitalize">
                        Download
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <DataTable columns={columns} data={transactions} className="rounded-none border-0" tableHeadClassName="bg-muted/50" />
            </CardContent>
        </Card>
    );
}
