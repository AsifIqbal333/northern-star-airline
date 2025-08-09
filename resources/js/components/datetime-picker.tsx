import { Clock } from 'lucide-react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Calendar } from './ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';

// Type definitions
interface DateTimePickerProps {
    value?: Date | null;
    onChange?: (date: Date | null) => void;
    placeholder?: string;
}

// Main DateTime Picker Component
const DateTimePicker: React.FC<DateTimePickerProps> = ({ value, onChange, placeholder = 'Pick a date and time' }) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [selectedDate, setSelectedDate] = useState<Date | null>(value ? new Date(value) : null);
    const [selectedTime, setSelectedTime] = useState<string>(value ? formatTime(new Date(value)) : '12:00 PM');

    // Generate time options with 15-minute intervals
    const timeOptions: string[] = [];
    for (let hour = 0; hour < 24; hour++) {
        for (let minute = 0; minute < 60; minute += 15) {
            const time = new Date(2000, 0, 1, hour, minute);
            const timeString = time.toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit',
                hour12: true,
            });
            timeOptions.push(timeString);
        }
    }

    function formatTime(date: Date): string {
        return date.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
        });
    }

    const handleDateSelect = (date: Date | undefined): void => {
        const selectedDate = date || null;
        setSelectedDate(selectedDate);
        updateDateTime(selectedDate, selectedTime);
    };

    const handleTimeSelect = (time: string): void => {
        setSelectedTime(time);
        if (selectedDate) {
            updateDateTime(selectedDate, time);
        }
    };

    const updateDateTime = (date: Date | null, timeString: string): void => {
        if (!date || !timeString) {
            onChange?.(null);
            return;
        }

        const [time, period] = timeString.split(' ');
        const [hours, minutes] = time.split(':');
        let hour = parseInt(hours, 10);

        if (period === 'PM' && hour !== 12) hour += 12;
        if (period === 'AM' && hour === 12) hour = 0;

        const newDateTime = new Date(date);
        newDateTime.setHours(hour, parseInt(minutes, 10), 0, 0);
        onChange?.(newDateTime);
    };

    const formatDisplayValue = (): string => {
        if (!selectedDate) return placeholder;

        const dateStr = selectedDate.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });

        return `${dateStr}, ${selectedTime}`;
    };

    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button
                    variant="outline"
                    className={`w-full justify-start text-left font-normal ${!selectedDate ? 'text-muted-foreground' : ''}`}
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {formatDisplayValue()}
                </Button>
            </PopoverTrigger>

            {isOpen && (
                <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
                    <PopoverContent className="w-auto p-0" align="start">
                        <div className="flex">
                            <Calendar mode="single" selected={selectedDate || undefined} onSelect={handleDateSelect} initialFocus />
                            <div className="border-l p-3">
                                <div className="mb-2 flex items-center">
                                    <Clock className="mr-2 h-4 w-4" />
                                    <span className="text-sm font-medium">Time</span>
                                </div>
                                <Select value={selectedTime} onValueChange={handleTimeSelect}>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select time" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {timeOptions.map((time: string) => (
                                            <SelectItem key={time} value={time}>
                                                {time}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>
                    </PopoverContent>
                </>
            )}
        </Popover>
    );
};

export default DateTimePicker;
