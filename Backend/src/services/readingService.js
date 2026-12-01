import {
	createReading as insertReading,
	deleteReading as removeReading,
	findReadingById,
	findReadingsPage,
	findReadingsInRange,
	updateReading as saveReading,
} from "../models/reading.js";
import { invalidateUserReportCache } from "./reportCache.js";

const maxReadingsPerDay = 4;

function httpError(status, message, errors) {
	return Object.assign(new Error(message), { status, errors });
}

async function assertDailyRules(userId, { date, slot }, editingId = null) {
	const readings = await findReadingsInRange(userId, date, date);
	const others = readings.filter((reading) => String(reading.id) !== String(editingId));
	if (others.length >= maxReadingsPerDay) {
		throw httpError(422, `You already have ${maxReadingsPerDay} readings on this date.`, {
			form: `You already have ${maxReadingsPerDay} readings on this date.`,
		});
	}
	if (others.some((reading) => reading.slot === slot)) {
		throw httpError(422, "A reading for this time slot already exists on this date.", {
			slot: "A reading for this time slot already exists on this date.",
		});
	}
}

export async function getReadings(userId, from, to, page, limit) {
	if (page == null && limit == null) {
		return findReadingsInRange(userId, from, to);
	}

	const currentPage = page ?? 1;
	const pageSize = limit ?? 20;
	const { readings, total } = await findReadingsPage(
		userId,
		from,
		to,
		pageSize,
		(currentPage - 1) * pageSize,
	);
	const totalPages = Math.ceil(total / pageSize);
	return {
		data: readings,
		pagination: {
			page: currentPage,
			limit: pageSize,
			total,
			totalPages,
			hasNext: currentPage < totalPages,
			hasPrevious: currentPage > 1 && total > 0,
		},
	};
}

export async function createReading(userId, input) {
	await assertDailyRules(userId, input);
	try {
		const reading = await insertReading({ userId, ...input });
		await invalidateUserReportCache(userId);
		return reading;
	} catch (error) {
		if (error.code === "23505") {
			throw httpError(422, "A reading for this time slot already exists on this date.", {
				slot: "A reading for this time slot already exists on this date.",
			});
		}
		throw error;
	}
}

export async function updateReading(userId, id, input) {
	if (!(await findReadingById(userId, id))) {
		throw httpError(404, "This reading no longer exists.");
	}
	await assertDailyRules(userId, input, id);
	try {
		const reading = await saveReading({ userId, id, ...input });
		if (reading) await invalidateUserReportCache(userId);
		return reading;
	} catch (error) {
		if (error.code === "23505") {
			throw httpError(422, "A reading for this time slot already exists on this date.", {
				slot: "A reading for this time slot already exists on this date.",
			});
		}
		throw error;
	}
}

export async function deleteReading(userId, id) {
	if (!(await removeReading(userId, id))) {
		throw httpError(404, "This reading no longer exists.");
	}
	await invalidateUserReportCache(userId);
}