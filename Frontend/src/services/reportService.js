import { previousMonthRange, startOfMonth } from '@/utils/date';
import { summarizeReadings } from '@/utils/stats';
import { USE_MOCK, request } from './api';
import { getReadingsInRange } from './readingService';
// Each report: { from, to, summary: { highest, lowest, average, total }, readings }
async function buildReport(type, from, to, date) {
    if (!USE_MOCK)
        return request(`/reports/${type}`, { params: { date } });
    const readings = await getReadingsInRange(from, to);
    return { from, to, summary: summarizeReadings(readings), readings };
}
// GET /reports/daily?date=
export function getDailyReport(date) {
    return buildReport('daily', date, date, date);
}
// GET /reports/month-to-date?date=  (1st of month -> selected date)
export function getMonthToDateReport(date) {
    return buildReport('month-to-date', startOfMonth(date), date, date);
}
// GET /reports/previous-month?date=  (whole previous calendar month)
export function getPreviousMonthReport(date) {
    const { from, to } = previousMonthRange(date);
    return buildReport('previous-month', from, to, date);
}
