import { formatCurrency } from '@/lib/utils';
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

// Types for our component
export type ProductData = {
    name: string;
    value1: number;
    orders: number;
    type: string;
    // value2: number;
    // value3: number;
    // value4: number;
    [key: string]: unknown;
};

type PerformanceBarChartProps = {
    data?: ProductData[];
    maxValue?: number;
    barColors?: string[];
};
type TooltipPaylod = {
    name: string;
    value: string;
    color: string;
    count: number;
};
type CustomTooltipProps = {
    active: boolean;
    payload: TooltipPaylod[];
    label: string;
};

// Sample data that matches the image
const defaultData: ProductData[] = [
    { name: 'Prod', value1: 45, orders: 5, type: 'Prod 1' },
    { name: 'Car', value1: 55, orders: 5, type: 'Prod 2' },
    { name: 'Prod', value1: 40, orders: 5, type: 'Prod 3' },
    { name: 'Prod', value1: 42, orders: 5, type: 'Prod 4' },
    { name: 'Car', value1: 50, orders: 5, type: 'Prod 5' },
];

export default function PerformanceBarChart({
    data = defaultData,
    maxValue = 60,
    barColors = ['#4169E1', '#4169E1', '#4169E1', '#4169E1'], // Royal blue color to match the image
}: PerformanceBarChartProps) {
    // Custom tooltip to improve the display of data
    const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
        // @ts-expect-error handled
        const title = payload && payload.length == 1 ? payload[0].payload.type : label;

        if (active && payload && payload.length) {
            return (
                <div className="rounded-md border border-gray-200 bg-white p-2 shadow-md">
                    <p className="font-semibold">{title}</p>
                    {payload.map((entry: TooltipPaylod, index: number) => {
                        return (
                            <p key={`tooltip-${index}`} style={{ color: entry.color }}>
                                {/* @ts-expect-error handled */}
                                {`Revenue: ${formatCurrency(entry.value)} (Orders: ${entry.payload.orders})`}
                            </p>
                        );
                    })}
                </div>
            );
        }
        return null;
    };

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart
                data={data}
                margin={{
                    top: 20,
                    right: 30,
                    left: 20,
                    bottom: 60,
                }}
                barGap={0} // Gap between bars in the same category
                barSize={10} // Width of each bar
            >
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={true} tickLine={true} tick={{ fontSize: 12 }} height={60} interval={0} angle={0} />
                <YAxis axisLine={true} tickLine={true} domain={[0, maxValue]} ticks={[0, 10, 20, 30, 40, 50]} />
                {/* @ts-expect-error unknown typescript warning */}
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="value1" stackId="stack" fill={barColors[0]} radius={[0, 0, 0, 0]} />
                <Bar dataKey="value2" stackId="stack" fill={barColors[1]} radius={[0, 0, 0, 0]} />
                <Bar dataKey="value3" stackId="stack" fill={barColors[2]} radius={[0, 0, 0, 0]} />
                <Bar dataKey="value4" stackId="stack" fill={barColors[3]} radius={[0, 0, 0, 0]} />
            </BarChart>
        </ResponsiveContainer>
    );
}
