import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { bookings } from '@/lib/data';
import { Link } from '@inertiajs/react';

export default function ActiveBookings() {
    return (
        <>
            <Card className="">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="text-lg font-medium">Active Bookings</CardTitle>
                            <Link href={'#'} className="text-theme text-sm font-semibold">
                                View all
                            </Link>
                        </div>
                        <div className="bg-theme-gray-light rounded-lg px-3 py-2">
                            <h3 className="text-xl font-medium">58</h3>
                            <p className="text-sm text-gray-500">Active Bookings</p>
                        </div>
                    </div>
                </CardHeader>
                <CardContent className="w-full overflow-x-auto">
                    <div className="w-full overflow-x-auto">
                        <Table className="w-full">
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="">Booking ID</TableHead>
                                    <TableHead>Services/Product</TableHead>
                                    <TableHead>Booking Date</TableHead>
                                    <TableHead>Status</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {bookings.map((item) => (
                                    <TableRow key={item.id} className="">
                                        <TableCell className="font-medium">{item.id}</TableCell>
                                        <TableCell>{item.service}</TableCell>
                                        <TableCell>{item.date}</TableCell>
                                        <TableCell>
                                            <Badge
                                                className={`${
                                                    item.status === 'Confirmed' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
                                                }`}
                                            >
                                                {item.status}
                                            </Badge>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                </CardContent>
            </Card>
        </>
    );
}
