export function roundOne(n) {
    return Math.round(n * 10) / 10;
}
// Highest, lowest, average (1 decimal) and total for a list of readings.
export function summarizeReadings(readings) {
    if (!readings || readings.length === 0) {
        return { highest: null, lowest: null, average: null, total: 0 };
    }
    const values = readings.map((r) => r.value);
    const sum = values.reduce((a, b) => a + b, 0);
    return {
        highest: Math.max(...values),
        lowest: Math.min(...values),
        average: roundOne(sum / values.length),
        total: values.length,
    };
}
