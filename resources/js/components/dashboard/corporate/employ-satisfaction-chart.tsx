import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useEffect, useRef, useState } from 'react';

interface SatisfactionDataPoint {
    department: string;
    percentage: number;
    color: string;
}

export default function EmploySatisfactionChart() {
    const employeeSatisfactionData: SatisfactionDataPoint[] = [
        { department: 'Sales', percentage: 70, color: '#4361ee' },
        { department: 'Marketing', percentage: 20, color: '#d2b8ff' },
        { department: 'Operations', percentage: 10, color: '#10172a' },
    ];

    const [containerWidth, setContainerWidth] = useState(0);
    const containerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const updateWidth = () => {
            if (containerRef.current) {
                setContainerWidth(containerRef.current.offsetWidth);
            }
        };

        updateWidth();
        window.addEventListener('resize', updateWidth);
        return () => window.removeEventListener('resize', updateWidth);
    }, []);

    const itemPercentage = (index: number, percentage: number) => {
        switch (index) {
            case 0:
                return percentage * 0.75;
            case 1:
                return percentage * 1.5;
            case 2:
                return percentage * 2;

            default:
                return percentage;
        }
    };

    const calculateBubbleSize = (percentage: number, width: number) => {
        const baseSize = width * 0.3;
        return (percentage / 100) * baseSize * 2;
    };

    return (
        <Card className="w-full">
            <CardHeader className="pb-2">
                <CardTitle className="text-lg">Employee Satisfaction</CardTitle>
            </CardHeader>
            <CardContent>
                <div ref={containerRef} className="relative flex h-64 w-full items-center justify-center">
                    {employeeSatisfactionData.map((item, index) => {
                        const size = calculateBubbleSize(itemPercentage(index, item.percentage), Math.max(containerWidth, 500));

                        // Calculate position (simplified for this demo)
                        let left, top;
                        if (index === 0) {
                            // Sales - largest bubble centered
                            left = '50%';
                            top = '50%';
                        } else if (index === 1) {
                            // Marketing - medium bubble top right
                            left = '70%';
                            top = '40%';
                        } else {
                            // Operations - small bubble bottom right
                            left = '65%';
                            top = '60%';
                        }

                        return (
                            <div
                                key={item.department}
                                className="absolute flex items-center justify-center rounded-full font-bold text-white"
                                style={{
                                    width: `${size}px`,
                                    height: `${size}px`,
                                    backgroundColor: item.color,
                                    left,
                                    top,
                                    transform: 'translate(-50%, -50%)',
                                    zIndex: 100 - item.percentage, // Larger bubbles behind
                                }}
                            >
                                {item.percentage}%
                            </div>
                        );
                    })}
                </div>
                <div className="mt-4 flex items-center justify-center space-x-4">
                    {employeeSatisfactionData.map((item) => (
                        <div key={item.department} className="flex items-center">
                            <div className="mr-2 h-3 w-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                            <span className="text-sm text-gray-500">{item.department}</span>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
