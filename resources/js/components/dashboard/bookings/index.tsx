import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { DataTable } from '@/components/ui/data-table';
import { Booking } from '@/types/global';
import FigureCard from '../figure-card';
import { columns } from './columns';

export default function Bookings({ bookings }: { bookings: Booking[] }) {
    return (
        <Card>
            <CardHeader className="space-y-3">
                <div className="grid grid-cols-2 gap-5 md:grid-cols-4">
                    <FigureCard className="bg-[#b5bbff]" title="total bookings" figure="250" />
                    <FigureCard className="bg-[#FDEBD0]" title="pending bookings" figure="48" />
                    <FigureCard className="bg-[#E8F8F5]" title="confirmed bookings" figure="148" />
                    <FigureCard className="bg-[#FFE7E7]" title="canceled bookings" figure="148" />
                </div>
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
