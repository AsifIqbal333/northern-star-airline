import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FC } from 'react';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, TooltipProps, XAxis, YAxis } from 'recharts';
import { Payload } from 'recharts/types/component/DefaultTooltipContent';

interface RevenueDataPoint {
    name: string;
    value: number;
}

interface CustomTooltipProps extends TooltipProps<number, string> {
    active?: boolean;
    payload?: Payload<number, string>[];
    label?: string;
}

export default function MonthlyRevenueChart() {
    // Sample data for monthly revenue growth
    const revenueData: RevenueDataPoint[] = [
        { name: 'Jan', value: 2100 },
        { name: 'Feb', value: 1800 },
        { name: 'Mar', value: 2300 },
        { name: 'Apr', value: 2800 },
        { name: 'May', value: 3200 },
        { name: 'Jun', value: 3700 },
        { name: 'Jul', value: 4100 },
        { name: 'Aug', value: 4300 },
        { name: 'Sep', value: 3900 },
        { name: 'Oct', value: 4000 },
        { name: 'Nov', value: 4200 },
        { name: 'Dec', value: 4380 },
    ];
    // Calculate growth percentage
    const firstMonth = revenueData[0].value;
    const lastMonth = revenueData[revenueData.length - 1].value;
    const growthPercentage = (((lastMonth - firstMonth) / firstMonth) * 100).toFixed(2);

    return (
        <Card className="w-full">
            <CardHeader className="pb-2">
                <CardTitle className="text-lg">Monthly Revenue Growth</CardTitle>
                <p className="text-sm text-gray-500">Last 12 Months</p>
            </CardHeader>
            <CardContent>
                <div className="flex flex-col">
                    <div className="flex items-baseline">
                        <h2 className="text-3xl font-bold">4.38K</h2>
                        <span className="ml-2 flex items-center text-sm text-green-500">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="mr-1 h-4 w-4">
                                <path
                                    fillRule="evenodd"
                                    d="M10 17a.75.75 0 01-.75-.75V5.612L5.29 9.77a.75.75 0 01-1.08-1.04l5.25-5.5a.75.75 0 011.08 0l5.25 5.5a.75.75 0 11-1.08 1.04l-3.96-4.158V16.25A.75.75 0 0110 17z"
                                    clipRule="evenodd"
                                />
                            </svg>
                            {growthPercentage}%
                        </span>
                    </div>
                    <div className="mt-4 h-48">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={revenueData} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
                                <CartesianGrid vertical={false} strokeDasharray="3 3" opacity={0.1} />
                                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                                <YAxis hide={true} />
                                <Tooltip content={<CustomTooltip />} />
                                <Line type="monotone" dataKey="value" stroke="#4361ee" strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

// Custom tooltip for the LineChart
const CustomTooltip: FC<CustomTooltipProps> = ({ active, payload }) => {
    if (active && payload && payload.length) {
        return (
            <div className="rounded-md border border-gray-200 bg-white p-2 shadow-sm">
                <p className="text-sm">{`${payload[0].payload.name}: $${payload[0].value}`}</p>
            </div>
        );
    }
    return null;
};
