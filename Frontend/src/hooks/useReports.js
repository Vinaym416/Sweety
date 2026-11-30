import { getDailyReport, getMonthToDateReport, getPreviousMonthReport } from '@/services/reportService';
import { useAsync } from './useAsync';
export function useReports(date) {
    const { data, loading, error, reload } = useAsync(async () => {
        const [daily, monthToDate, previousMonth] = await Promise.all([
            getDailyReport(date),
            getMonthToDateReport(date),
            getPreviousMonthReport(date),
        ]);
        return { daily, monthToDate, previousMonth };
    }, [date]);
    return { reports: data, loading, error, reload };
}
