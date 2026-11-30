// All dates are handled as local "YYYY-MM-DD" strings.
const pad = (n) => String(n).padStart(2, '0');
export function toISODate(d) {
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
export function parseISODate(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d);
}
export function todayISO() {
    return toISODate(new Date());
}
export function isValidISODate(iso) {
    if (typeof iso !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(iso))
        return false;
    return toISODate(parseISODate(iso)) === iso;
}
export function isFutureDate(iso, today = todayISO()) {
    return iso > today;
}
export function addDays(iso, days) {
    const d = parseISODate(iso);
    d.setDate(d.getDate() + days);
    return toISODate(d);
}
export function startOfMonth(iso) {
    return `${iso.slice(0, 7)}-01`;
}
export function previousMonthRange(iso) {
    const d = parseISODate(iso);
    const first = new Date(d.getFullYear(), d.getMonth() - 1, 1);
    const last = new Date(d.getFullYear(), d.getMonth(), 0);
    return { from: toISODate(first), to: toISODate(last) };
}
export function formatLongDate(iso) {
    return parseISODate(iso).toLocaleDateString('en-US', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
    });
}
export function formatShortDate(iso) {
    return parseISODate(iso).toLocaleDateString('en-US', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
}
export function formatMonth(iso) {
    return parseISODate(iso).toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
}
export function formatDateTime(isoDateTime) {
    const d = new Date(isoDateTime);
    return d.toLocaleString('en-US', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
    });
}
