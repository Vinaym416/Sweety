import { createContext, useContext, useState } from 'react';
import { todayISO } from '@/utils/date';
const SelectedDateContext = createContext(null);
// Shared between Dashboard and Reports so both follow the same date.
export function SelectedDateProvider({ children }) {
    const [selectedDate, setSelectedDate] = useState(() => todayISO());
    return (<SelectedDateContext.Provider value={{ selectedDate, setSelectedDate }}>
      {children}
    </SelectedDateContext.Provider>);
}
export function useSelectedDate() {
    const ctx = useContext(SelectedDateContext);
    if (!ctx)
        throw new Error('useSelectedDate must be used inside SelectedDateProvider');
    return ctx;
}
