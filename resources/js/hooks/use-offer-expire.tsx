import { getTimeLeft } from '@/lib/utils';
import { TimeLeft } from '@/types';
import { Promotion } from '@/types/website';
import { useEffect, useState } from 'react';

export function useOfferExpire(offer: Promotion | null): TimeLeft | null {
    const [offerExpiresIn, setOfferExpiresIn] = useState<TimeLeft | null>(() => {
        if (!offer) return null;
        return getTimeLeft(offer.end_date);
    });

    // Countdown timer logic
    useEffect(() => {
        // Only run the timer if we have offer expiration data
        if (!offerExpiresIn) return;

        const interval = setInterval(() => {
            setOfferExpiresIn((prevTime) => {
                // Safety check
                if (!prevTime) return null;

                // Calculate new time
                let newSeconds = prevTime.seconds - 1;
                let newMinutes = prevTime.minutes;
                let newHours = prevTime.hours;
                let newDays = prevTime.days;

                // Update timer with proper carrying
                if (newSeconds < 0) {
                    newSeconds = 59;
                    newMinutes -= 1;
                }

                if (newMinutes < 0) {
                    newMinutes = 59;
                    newHours -= 1;
                }

                if (newHours < 0) {
                    newHours = 23;
                    newDays -= 1;
                }

                // Check if timer has expired
                if (newDays < 0) {
                    // resetCountdownTimer();
                    // return { ...promotionOffer };
                    return null;
                }

                return {
                    days: newDays,
                    hours: newHours,
                    minutes: newMinutes,
                    seconds: newSeconds,
                };
            });
        }, 1000);

        // Cleanup the interval when component unmounts
        return () => clearInterval(interval);
    }, [offerExpiresIn]);

    return offerExpiresIn;
}
