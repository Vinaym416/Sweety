import { findReadingsInRange } from "../models/reading.js";
import { cacheReport, getCachedReport } from "./reportCache.js";

function summarize(readings) {
	if (readings.length === 0) {
		return { highest: null, lowest: null, average: null, total: 0 };
	}
	const values = readings.map((reading) => reading.value);
	const sum = values.reduce((total, value) => total + value, 0);
	return {
		highest: Math.max(...values),
		lowest: Math.min(...values),
		average: Math.round((sum / values.length) * 10) / 10,
		total: values.length,
	};
}

function getPreviousMonthRange(date) {
	const [year, month] = date.split("-").map(Number);
	const previousMonthLastDay = new Date(Date.UTC(year, month - 1, 0)).getUTCDate();
	const previousMonth = month === 1 ? 12 : month - 1;
	const previousMonthYear = month === 1 ? year - 1 : year;
	const from = `${previousMonthYear}-${String(previousMonth).padStart(2, "0")}-01`;
	const to = `${previousMonthYear}-${String(previousMonth).padStart(2, "0")}-${String(previousMonthLastDay).padStart(2, "0")}`;
	return { from, to };
}

export async function getReport(userId, type, date) {
	const { report: cached, version } = await getCachedReport(userId, type, date);
	if (cached) return cached;

	let from = date;
	let to = date;
	if (type === "month-to-date") {
		from = `${date.slice(0, 7)}-01`;
	} else if (type === "previous-month") {
		({ from, to } = getPreviousMonthRange(date));
	}

	const readings = await findReadingsInRange(userId, from, to);
	const report = { from, to, summary: summarize(readings), readings };
	await cacheReport(userId, type, date, report, version);
	return report;
}