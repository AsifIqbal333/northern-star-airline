import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { DataTable } from '@/components/ui/data-table';
import { cn, formatCurrency } from '@/lib/utils';
import { SharedData } from '@/types';
import { Transaction } from '@/types/database';
import { Link, usePage } from '@inertiajs/react';
import FigureCard from '../figure-card';
import { columns } from './columns';

interface PageProps extends SharedData {
    totalRevenue: number;
    rentalRevenue: number;
    productRevenue: number;
    transactions: Transaction[];
}

export default function Transactions({ role = 'vendor' }: { role?: 'admin' | 'vendor' }) {
    const props = usePage<PageProps>().props;
    const today = `Updates as of ${new Date().toLocaleDateString('en-US', {
        month: 'short', // Jan
        day: 'numeric', // 5
        year: 'numeric', // 2025
    })}`;

    return (
        <Card>
            <CardHeader className="space-y-3">
                <div className="flex flex-col gap-4 lg:flex-row lg:justify-between lg:gap-2">
                    <div
                        className={cn(
                            'gap-5',
                            role === 'vendor' && 'grid grid-cols-2',
                            role === 'admin' && 'flex w-full flex-wrap items-center justify-between',
                        )}
                    >
                        {role === 'vendor' && (
                            <>
                                <FigureCard className="bg-theme-green" title="total revenue this month" description={today} figure="$3,750" />
                                <FigureCard
                                    className="bg-theme-orange"
                                    title="pending payouts"
                                    description="Settlements awaiting processing"
                                    figure="$1,450"
                                />
                            </>
                        )}

                        {role === 'admin' && (
                            <>
                                <FigureCard
                                    className="bg-theme-green"
                                    title="total revenue this month"
                                    description={today}
                                    figure={formatCurrency(props.totalRevenue)}
                                />
                                <FigureCard
                                    className="bg-theme-purple"
                                    title="payment from car bookings"
                                    description={today}
                                    figure={formatCurrency(props.rentalRevenue)}
                                />
                                <FigureCard
                                    className="bg-theme-green"
                                    title="payment from e-commerce sales"
                                    description={formatCurrency(props.productRevenue)}
                                    figure="$1,450"
                                />
                                <FigureCard className="bg-theme-red" title="payment from loyalty programs" description={today} figure="$0" />
                            </>
                        )}
                    </div>
                    {role === 'vendor' && (
                        <Button variant={'theme'} className="capitalize">
                            request payout
                        </Button>
                    )}
                </div>

                {/* <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-theme-gray mb-0.5 text-lg font-medium capitalize">Payment history</h3>
                    <Button variant={'theme'} className="capitalize">
                        Download full history
                    </Button>
                </div> */}
            </CardHeader>
            <CardContent>
                <DataTable columns={columns} data={props.transactions} className="mt-5 rounded-none border-0" tableHeadClassName="bg-muted/50" />

                <p className="text-muted-foreground mt-5 text-sm">
                    Need help with payouts? Contact{' '}
                    <Link href={route('support')} className="text-theme">
                        support
                    </Link>{' '}
                    now.
                </p>
            </CardContent>
        </Card>
    );
}
