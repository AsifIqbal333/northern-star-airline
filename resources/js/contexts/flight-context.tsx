import { flightTripTypes } from '@/lib/data';
import { createContext, ReactNode, useContext, useState } from 'react';

type SearchFlight = {
    tripType: string;
    from: string;
    to: string;
    fromAirport: string;
    toAirport: string;
    departure: Date | undefined;
    arrival: Date | undefined;
};

type FlightContextType = {
    flight: SearchFlight;
    setFlight: React.Dispatch<React.SetStateAction<SearchFlight>>;
};

const FlightContext = createContext<FlightContextType | undefined>(undefined);

type ThemeProviderProps = {
    children: ReactNode;
};

export const FlightProvider = ({ children }: ThemeProviderProps) => {
    const [flight, setFlight] = useState<SearchFlight>({
        tripType: flightTripTypes[0].value,
        from: '',
        to: '',
        fromAirport: '',
        toAirport: '',
        departure: undefined,
        arrival: undefined,
    });

    return (
        <FlightContext.Provider
            value={{
                flight,
                setFlight,
            }}
        >
            {children}
        </FlightContext.Provider>
    );
};

export const useFlight = () => {
    const context = useContext(FlightContext);
    if (context === undefined) {
        throw new Error('useFlight must be used within a ContextProvider');
    }
    return context;
};
