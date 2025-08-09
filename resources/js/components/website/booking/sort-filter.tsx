import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn, generateTimeSlots } from '@/lib/utils';
import { trans } from 'laravel-translator';
import { useState } from 'react';

const sortOptions = [
    { label: trans('website.recommended'), value: 'recommended' },
    { label: trans('website.lowestPrice'), value: 'lowestPrice' },
    // { label: trans('website.highestPrice'), value: 'highestPrice' },
];

export default function SortFilter() {
    const [sort, setSort] = useState(sortOptions[0].value);
    const [filter, setFilter] = useState('');
    const timeOptions = generateTimeSlots();

    return (
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
            <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-800">{trans('website.sortBy')}:</span>
                {sortOptions.map((item) => (
                    <button
                        key={item.value}
                        className={cn(
                            'cursor-pointer rounded-sm border border-gray-200 px-3 py-1.5 text-sm',
                            sort === item.value && 'border-theme bg-theme/10 text-theme',
                        )}
                        onClick={() => setSort(item.value)}
                    >
                        {item.label}
                    </button>
                ))}
            </div>
            <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-800">{trans('website.filterBy')}:</span>
                <Select defaultValue={filter} onValueChange={setFilter}>
                    <SelectTrigger className="h-9 w-[180px] focus-visible:ring-0">
                        <SelectValue placeholder={trans('website.departureTime')} />
                    </SelectTrigger>
                    <SelectContent className="py-0 focus:outline-none">
                        <SelectGroup>
                            <SelectLabel>{trans('website.selectDepartureTime')}</SelectLabel>
                            {timeOptions.map((item) => (
                                <SelectItem key={item} value={item}>
                                    {item}
                                </SelectItem>
                            ))}
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>
        </div>
    );
}
