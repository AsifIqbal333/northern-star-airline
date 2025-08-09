import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { useState } from 'react';

type Day = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

interface DaySchedule {
    isActive: boolean;
    startTime: string;
    endTime: string;
}

interface OperationalHoursProps {
    onChange?: (schedule: Record<Day, DaySchedule>) => void;
}

const timeOptions = [
    '00:00',
    '00:30',
    '01:00',
    '01:30',
    '02:00',
    '02:30',
    '03:00',
    '03:30',
    '04:00',
    '04:30',
    '05:00',
    '05:30',
    '06:00',
    '06:30',
    '07:00',
    '07:30',
    '08:00',
    '08:30',
    '09:00',
    '09:30',
    '10:00',
    '10:30',
    '11:00',
    '11:30',
    '12:00',
    '12:30',
    '13:00',
    '13:30',
    '14:00',
    '14:30',
    '15:00',
    '15:30',
    '16:00',
    '16:30',
    '17:00',
    '17:30',
    '18:00',
    '18:30',
    '19:00',
    '19:30',
    '20:00',
    '20:30',
    '21:00',
    '21:30',
    '22:00',
    '22:30',
    '23:00',
    '23:30',
];

export default function OperationalHours({ onChange }: OperationalHoursProps) {
    const [schedule, setSchedule] = useState<Record<Day, DaySchedule>>({
        Monday: { isActive: true, startTime: '09:00', endTime: '17:00' },
        Tuesday: { isActive: true, startTime: '09:00', endTime: '17:00' },
        Wednesday: { isActive: false, startTime: '09:00', endTime: '17:00' },
        Thursday: { isActive: false, startTime: '09:00', endTime: '17:00' },
        Friday: { isActive: true, startTime: '09:00', endTime: '17:00' },
        Saturday: { isActive: false, startTime: '09:00', endTime: '17:00' },
        Sunday: { isActive: false, startTime: '09:00', endTime: '17:00' },
    });

    const updateSchedule = (day: Day, updates: Partial<DaySchedule>) => {
        const updatedSchedule = {
            ...schedule,
            [day]: { ...schedule[day], ...updates },
        };

        setSchedule(updatedSchedule);

        if (onChange) {
            onChange(updatedSchedule);
        }
    };

    const toggleDay = (day: Day) => {
        updateSchedule(day, { isActive: !schedule[day].isActive });
    };

    const updateTime = (day: Day, type: 'startTime' | 'endTime', value: string) => {
        updateSchedule(day, { [type]: value });
    };

    const formatTimeRange = (day: Day) => {
        if (!schedule[day].isActive) return 'Closed';
        return `${schedule[day].startTime} - ${schedule[day].endTime}`;
    };

    return (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {Object.entries(schedule).map(([day, daySchedule]) => (
                <div key={day} className="bg-theme-gray-light flex flex-col rounded-lg p-4">
                    <div className="flex items-center gap-3">
                        <Switch
                            checked={daySchedule.isActive}
                            onCheckedChange={() => toggleDay(day as Day)}
                            className={daySchedule.isActive ? 'bg-green-500' : 'bg-red-500'}
                        />
                        <span className="font-medium">{day}</span>
                        {formatTimeRange(day as Day) && <span className="text-sm text-gray-500">{formatTimeRange(day as Day)}</span>}
                    </div>
                    <div className="space-y-4 p-4">
                        {!daySchedule.isActive ? (
                            <div className="text-center text-gray-500">Closed</div>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Select
                                    value={daySchedule.startTime}
                                    onValueChange={(value) => updateTime(day as Day, 'startTime', value)}
                                    disabled={!daySchedule.isActive}
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="Start" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {timeOptions.map((time) => (
                                            <SelectItem key={time} value={time}>
                                                {time}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>

                                <span className="text-gray-500">to</span>

                                <Select
                                    value={daySchedule.endTime}
                                    onValueChange={(value) => updateTime(day as Day, 'endTime', value)}
                                    disabled={!daySchedule.isActive}
                                >
                                    <SelectTrigger className="w-full">
                                        <SelectValue placeholder="End" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {timeOptions.map((time) => (
                                            <SelectItem key={time} value={time}>
                                                {time}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
}
