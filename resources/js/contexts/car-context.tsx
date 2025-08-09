import { Car } from '@/types/website';
import { trans } from 'laravel-translator';
import { createContext, ReactNode, useContext, useState } from 'react';

type SearchCarRental = {
    pickUp: string;
    dropOff: string;
    pickUpDate: Date | undefined;
    dropOffDate: Date | undefined;
};

type CarRentalContextType = {
    steps: { label: string; value: string }[];
    step: string;
    setStep: React.Dispatch<React.SetStateAction<string>>;
    carRentalQuery: SearchCarRental;
    setCarRentalQuery: React.Dispatch<React.SetStateAction<SearchCarRental>>;
    carRental: Car | undefined;
    setCarRental: React.Dispatch<React.SetStateAction<Car | undefined>>;
};

const CarRentalContext = createContext<CarRentalContextType | undefined>(undefined);

type ThemeProviderProps = {
    children: ReactNode;
};

export const CarRentalProvider = ({ children }: ThemeProviderProps) => {
    const steps = [
        // { label: trans('website.selectLocation'), value: 'selectLocation' },
        { label: trans('website.chooseCar'), value: 'chooseCars' },
        { label: trans('website.reserveYourSeat'), value: 'reserveYourSeat' },
        // { label: trans('website.payment'), value: 'payment' },
    ];
    const [step, setStep] = useState<string>(steps[0].value);
    const [carRentalQuery, setCarRentalQuery] = useState<SearchCarRental>({
        pickUp: '',
        dropOff: '',
        pickUpDate: undefined,
        dropOffDate: undefined,
    });
    const [carRental, setCarRental] = useState<Car | undefined>();

    return (
        <CarRentalContext.Provider
            value={{
                steps,
                step,
                setStep,
                carRentalQuery,
                setCarRentalQuery,
                carRental,
                setCarRental,
            }}
        >
            {children}
        </CarRentalContext.Provider>
    );
};

export const useCarRental = () => {
    const context = useContext(CarRentalContext);
    if (context === undefined) {
        throw new Error('useCarRental must be used within a ContextProvider');
    }
    return context;
};
