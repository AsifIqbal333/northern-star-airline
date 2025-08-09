import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { trans } from 'laravel-translator';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

export default function DateSelector() {
    // State for currently selected week
    const [currentWeekOffset, setCurrentWeekOffset] = useState(0);
    const [selectedDayIndex, setSelectedDayIndex] = useState(2); // Friday selected by default

    // Function to generate dates for a week based on offset
    const generateWeekDates = (weekOffset: number) => {
        const today = new Date();
        const startOfWeek = new Date(today);
        startOfWeek.setDate(today.getDate() + weekOffset * 7);

        const days = [];
        for (let i = 0; i < 7; i++) {
            const date = new Date(startOfWeek);
            date.setDate(startOfWeek.getDate() + i - startOfWeek.getDay() + 1); // Start from Monday

            const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
            const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

            days.push({
                fullDate: date,
                dayName: dayNames[i],
                date: date.getDate(),
                month: monthNames[date.getMonth()],
                price: 450, // Mock price for all days
            });
        }

        return days;
    };

    // Get current week dates
    const weekDates = generateWeekDates(currentWeekOffset);

    // Handlers for navigation
    const handlePrevWeek = () => {
        setCurrentWeekOffset(currentWeekOffset - 1);
    };

    const handleNextWeek = () => {
        setCurrentWeekOffset(currentWeekOffset + 1);
    };

    // Handler for day selection
    const handleDaySelect = (index: number) => {
        setSelectedDayIndex(index);
    };

    return (
        <div className="flex items-center rounded-lg rounded-t-lg border-t-[0.5px] border-t-gray-100 bg-white px-5 shadow-xl">
            <Button
                variant="ghost"
                onClick={handlePrevWeek}
                className="h-6 w-6 cursor-pointer rounded-full bg-gray-200 transition-all hover:bg-gray-400 hover:text-white"
            >
                <ChevronLeft size={16} />
            </Button>

            <div className="flex-1 overflow-x-auto">
                <div className="flex min-w-max">
                    {weekDates.map((day, index) => (
                        <div
                            key={index}
                            onClick={() => handleDaySelect(index)}
                            className={cn(
                                'min-w-20 flex-1 cursor-pointer p-3 text-center',
                                selectedDayIndex === index ? 'border-b-3 border-b-yellow-400' : '',
                                index !== weekDates.length - 1 && 'border-r',
                            )}
                        >
                            <p className="text-sm text-gray-500">
                                {day.dayName}. {day.date} {day.month}
                            </p>
                            <p className="mt-1 font-medium">
                                {trans('website.usd')} {day.price}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            <Button
                variant="ghost"
                onClick={handleNextWeek}
                className="h-6 w-6 cursor-pointer rounded-full bg-gray-200 transition-all hover:bg-gray-400 hover:text-white"
            >
                <ChevronRight />
            </Button>
        </div>
    );
}
