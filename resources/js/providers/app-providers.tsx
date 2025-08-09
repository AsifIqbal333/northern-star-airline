import { CarRentalProvider } from '@/contexts/car-context';
import { FlightProvider } from '@/contexts/flight-context';
import React from 'react';

type AppProviderProps = {
    children: React.ReactNode;
};

export const AppProvider = ({ children }: AppProviderProps) => {
    return (
        <FlightProvider>
            <CarRentalProvider>{children}</CarRentalProvider>
        </FlightProvider>
    );
};
