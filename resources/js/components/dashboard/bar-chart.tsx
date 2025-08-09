import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis } from 'recharts';

export default function ItemBarChart() {
    // Sample data for the bar chart
    const productPerformanceData = [
        { name: 'Prod 1', min: 0, max: 45, open: 35, close: 28 },
        { name: 'Prod 2', min: 0, max: 55, open: 35, close: 18 },
        { name: 'Prod 3', min: 0, max: 40, open: 30, close: 5 },
        { name: 'Prod 4', min: 0, max: 42, open: 32, close: 10 },
        { name: 'Prod 5', min: 0, max: 50, open: 40, close: 22 },
        { name: 'Prod 6', min: 0, max: 41, open: 31, close: 15 },
        { name: 'Prod 7', min: 0, max: 52, open: 38, close: 18 },
        { name: 'Prod 8', min: 0, max: 39, open: 29, close: 12 },
        { name: 'Prod 9', min: 0, max: 42, open: 28, close: 14 },
        { name: 'Prod 10', min: 0, max: 53, open: 36, close: 18 },
        { name: 'Prod 11', min: 0, max: 49, open: 38, close: 28 },
    ];

    return (
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={productPerformanceData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" className="stroke-gray-200" />
                <XAxis dataKey="name" className="text-xs" />
                <YAxis domain={[0, 60]} className="text-xs" />
                <Bar dataKey="min" fill="transparent" stackId="stack" />
                <Bar dataKey="max" fill="#3b82f6" stackId="stack" radius={[4, 4, 0, 0]} barSize={5} />
            </BarChart>
        </ResponsiveContainer>
    );
}
