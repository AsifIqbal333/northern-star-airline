import { cn } from '@/lib/utils';
import { CartStep as CartStepType } from '@/types/global';
import { trans } from 'laravel-translator';
import { Check } from 'lucide-react';

export default function CartSteps({ currentStep, className }: { currentStep: CartStepType; className?: string }) {
    return (
        // Step Indicator
        <div className={cn('mb-8', className)}>
            <div className="flex justify-center">
                <div className="relative flex w-full max-w-4xl items-center">
                    {/* Steps */}
                    <div className="relative z-10 flex w-full justify-between gap-1 sm:gap-2 md:gap-5">
                        {/* Step 1: Shopping Cart */}
                        <ShowStep currentStep={currentStep} stepIndex={0} stepText={trans('website.shoppingCart')} />

                        {/* Step 2: Checkout Details */}
                        <ShowStep currentStep={currentStep} stepIndex={1} stepText={trans('website.checkoutDetails')} />

                        {/* Step 3: Order Complete */}
                        <ShowStep currentStep={currentStep} stepIndex={2} stepText={trans('website.orderComplete')} />
                    </div>
                </div>
            </div>
        </div>
    );
}

function ShowStep({ currentStep, stepIndex, stepText }: { currentStep: CartStepType; stepIndex: number; stepText: string }) {
    // Helper function to determine step status
    const getStepStatus = (stepIndex: number): 'active' | 'completed' | 'pending' => {
        const stepOrder = { cart: 0, checkout: 1, complete: 2 };
        const currentStepIndex = stepOrder[currentStep];

        if (stepIndex < currentStepIndex) return 'completed';
        if (stepIndex === currentStepIndex) return 'active';
        return 'pending';
    };

    const showBorder = (stepIndex: number) => {
        return getStepStatus(stepIndex) === 'active' || getStepStatus(stepIndex) === 'completed';
    };
    return (
        <div
            className={cn(
                'flex items-center gap-1 pb-4 sm:w-full sm:gap-2 md:gap-3',
                showBorder(stepIndex) ? 'border-b-2' : '',
                getStepStatus(stepIndex) === 'active'
                    ? 'border-theme'
                    : getStepStatus(stepIndex) === 'completed'
                      ? 'border-green-500'
                      : 'border-gray-300',
            )}
        >
            <div
                className={`flex h-5 w-5 items-center justify-center rounded-full text-xs text-white sm:h-6 sm:w-6 sm:text-sm md:h-7 md:w-7 ${
                    getStepStatus(stepIndex) === 'active' ? 'bg-amber-500' : getStepStatus(stepIndex) === 'completed' ? 'bg-green-500' : 'bg-gray-300'
                }`}
            >
                {getStepStatus(stepIndex) === 'completed' ? <Check size={16} /> : stepIndex + 1}
            </div>
            <span
                className={`text-xs font-medium md:text-sm ${
                    getStepStatus(stepIndex) === 'active'
                        ? 'text-amber-500'
                        : getStepStatus(stepIndex) === 'completed'
                          ? 'text-green-500'
                          : 'text-gray-400'
                }`}
            >
                {stepText}
            </span>
        </div>
    );
}
