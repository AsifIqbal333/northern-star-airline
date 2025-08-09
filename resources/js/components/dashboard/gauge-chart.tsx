import { Card, CardContent } from '@/components/ui/card';
import { MoveUpRight } from 'lucide-react';

export default function GaugeChart() {
    // Revenue data
    const revenueData = {
        achieved: 15700,
        target: 20000,
        percentComplete: 78.5, // (15700 / 20000) * 100
        remainingTarget: 4300,
        percentGrowth: 5.5,
    };

    // Calculate the circle's circumference and stroke dash
    const radius = 70;
    const circumference = 2 * Math.PI * radius;
    const strokeDasharray = circumference;
    const strokeDashoffset = circumference * (1 - revenueData.percentComplete / 100);

    return (
        <Card className="w-full p-0 pt-5 md:pt-0">
            <CardContent>
                <div className="flex flex-col items-center justify-between md:flex-row">
                    <div className="">
                        <div className="mb-8">
                            <h3 className="text-theme-gray mb-2 text-lg font-semibold md:text-xl">Total Revenue This Month</h3>
                            <p className="text-sm text-gray-500">Compared to last month performance</p>
                        </div>
                        <div className="space-y-2">
                            <div className="flex items-center">
                                <div className="mr-2 h-3 w-3 rounded-full bg-blue-500"></div>
                                <span className="text-sm font-medium text-gray-500">Revenue achieved:</span>
                                <span className="text-theme-gray ml-1 text-sm font-bold">${revenueData.achieved.toLocaleString()}</span>
                            </div>
                            <div className="flex items-center">
                                <div className="mr-2 h-3 w-3 rounded-full bg-gray-200"></div>
                                <span className="text-sm font-medium text-gray-500">Remaining target:</span>
                                <span className="text-theme-gray ml-1 text-sm font-bold">${revenueData.remainingTarget.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>

                    <div className="relative flex h-60 w-60 items-center justify-center">
                        <svg className="h-full w-full -rotate-90 transform" viewBox="0 0 200 200">
                            {/* Background Circle */}
                            <circle cx="100" cy="100" r={radius} fill="none" stroke="#f3f4f6" strokeWidth="12" />
                            {/* Progress Circle */}
                            <circle
                                cx="100"
                                cy="100"
                                r={radius}
                                fill="none"
                                stroke="#3b82f6"
                                strokeWidth="12"
                                strokeDasharray={strokeDasharray}
                                strokeDashoffset={strokeDashoffset}
                                strokeLinecap="round"
                            />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-theme-gray mb-1 text-xl font-bold md:text-2xl">${revenueData.achieved.toLocaleString()}</span>
                            <span className="hidden items-center text-xs text-green-500 sm:flex">
                                <MoveUpRight size={16} className="mr-1" />
                                {revenueData.percentGrowth}% from last month
                            </span>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
