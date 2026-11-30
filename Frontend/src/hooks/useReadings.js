import { getReadingsByDate } from '@/services/readingService';
import { useAsync } from './useAsync';
export function useReadings(date) {
    const { data, loading, error, reload } = useAsync(() => getReadingsByDate(date), [date]);
    return { readings: data ?? [], loading, error, reload };
}
