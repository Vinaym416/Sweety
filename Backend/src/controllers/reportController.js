import * as reportService from "../services/reportService.js";

export async function daily(req, res) {
	res.json(await reportService.getReport(req.userId, "daily", req.query.date));
}

export async function monthToDate(req, res) {
	res.json(await reportService.getReport(req.userId, "month-to-date", req.query.date));
}

export async function previousMonth(req, res) {
	res.json(await reportService.getReport(req.userId, "previous-month", req.query.date));
}