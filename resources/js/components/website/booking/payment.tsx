import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { currencyOptions, paymentMethods } from '@/lib/data';
import { cn } from '@/lib/utils';
import { trans } from 'laravel-translator';
import { useState } from 'react';

interface PageProps {
    children: React.ReactNode;
    className?: string;
}

export default function Payment({ className, children }: PageProps) {
    const [currency, setCurrency] = useState(currencyOptions[0].value);
    return (
        <>
            <div className={cn('border-theme rounded-lg border p-5', className)}>
                {children}
                <div className="mt-5 border-b">
                    <div className="mb-4 flex items-center justify-between">
                        <h3 className="text-base font-medium">{trans('website.chooseYourPreferredCurrency')}</h3>
                        <Select defaultValue={currency} onValueChange={setCurrency}>
                            <SelectTrigger className="w-[100px]">
                                <SelectValue placeholder="Select a currency" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectLabel>Currencies</SelectLabel>
                                    {currencyOptions.map((option) => (
                                        <SelectItem key={option.value} value={option.value}>
                                            {option.label}
                                        </SelectItem>
                                    ))}
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                <div className="mt-5">
                    <h3 className="text-base font-medium">{trans('website.chooseYourPaymentMethod')}</h3>
                    <RadioGroup defaultValue="comfortable" className="mt-5">
                        {paymentMethods.map((method) => (
                            <Label key={method.value} className="flex cursor-pointer items-center space-x-2 rounded-md border p-4">
                                <RadioGroupItem value={method.value} id={method.value} />
                                <span>{method.label}</span>
                            </Label>
                        ))}
                    </RadioGroup>
                </div>
            </div>
            <div className={cn('border-theme rounded-lg border px-10 py-5', className)}>
                <h3 className="text-lg font-medium">{trans('website.fareDetails')}</h3>
                <div className="mt-3 space-y-3 border-b pb-3">
                    <div className="flex items-center justify-between">
                        <span className="text-base font-medium capitalize">{trans('website.flightPrice')}</span>
                        <span className="text-base font-medium">{currency} 450</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-base font-medium capitalize">{trans('website.fuelSurcharge')}</span>
                        <span className="text-base font-medium">{currency} 450</span>
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-base font-medium capitalize">{trans('website.taxFee')}</span>
                        <span className="text-base font-medium">{currency} 450</span>
                    </div>
                </div>
                <div className="flex items-center justify-between pt-3">
                    <span className="text-base font-medium capitalize">{trans('website.totalPrice')}</span>
                    <span className="text-base font-semibold">{currency} 450</span>
                </div>
                <div className="mt-5 flex items-end justify-end">
                    <Button variant={'theme'} className="h-9 cursor-pointer px-10">
                        {trans('website.continue')}
                    </Button>
                </div>
                {/* <div className="flex flex-col items-end pt-5">
                    <div className="flex flex-col gap-2">
                        <span className="text-base font-medium capitalize">{trans('website.totalPrice')}</span>
                        <span className="text-base font-semibold">{currency} 450</span>
                    </div>

                    <Button variant={'theme'} className="mt-5 h-9 cursor-pointer px-10">
                        {trans('website.continue')}
                    </Button>
                </div> */}
            </div>
        </>
    );
}
