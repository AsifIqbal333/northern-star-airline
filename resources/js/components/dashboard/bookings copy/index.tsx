import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { DataTable } from '@/components/ui/data-table';
import { Booking } from '@/types/global';
import { columns } from './columns';

export default function Bookings({ bookings }: { bookings: Booking[] }) {
    return (
        <Card>
            <CardHeader className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-theme-gray mb-0.5 text-lg font-medium capitalize">booking details</h3>
                </div>
            </CardHeader>
            <CardContent>
                <DataTable columns={columns} data={bookings} className="rounded-none border-0" tableHeadClassName="bg-muted/50" />
            </CardContent>
        </Card>
    );
}
