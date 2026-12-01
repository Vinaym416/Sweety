import * as readingService from "../services/readingService.js";

export async function list(req, res) {
	const page = req.query.page == null ? undefined : Number(req.query.page);
	const limit = req.query.limit == null ? undefined : Number(req.query.limit);
	res.json(await readingService.getReadings(req.userId, req.query.from, req.query.to, page, limit));
}

export async function create(req, res) {
	res.status(201).json(await readingService.createReading(req.userId, req.body));
}

export async function update(req, res) {
	res.json(await readingService.updateReading(req.userId, req.params.id, req.body));
}

export async function remove(req, res) {
	await readingService.deleteReading(req.userId, req.params.id);
	res.status(204).end();
}