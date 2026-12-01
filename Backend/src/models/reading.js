import { pool } from "../config/database.js";

const readingColumns = `
	id,
	user_id AS "userId",
	date::text AS date,
	slot,
	value,
	recorded_at AS "recordedAt"
`;

export async function initializeReadingsTable() {
	await pool.query(`
		CREATE TABLE IF NOT EXISTS readings (
			id BIGSERIAL PRIMARY KEY,
			user_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
			date DATE NOT NULL,
			slot VARCHAR(32) NOT NULL CHECK (slot IN (
				'morning_fasting', 'after_breakfast', 'after_lunch', 'after_dinner'
			)),
			value INTEGER NOT NULL CHECK (value BETWEEN 40 AND 600),
			recorded_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
			UNIQUE (user_id, date, slot)
		)
	`);
	console.info("Readings table is ready.");
}

export async function findReadingsInRange(userId, from, to) {
	const { rows } = await pool.query(
		`SELECT ${readingColumns} FROM readings
		 WHERE user_id = $1 AND date BETWEEN $2 AND $3
		 ORDER BY date, CASE slot
			 WHEN 'morning_fasting' THEN 1
			 WHEN 'after_breakfast' THEN 2
			 WHEN 'after_lunch' THEN 3
			 WHEN 'after_dinner' THEN 4
		 END`,
		[userId, from, to],
	);
	return rows;
}

export async function findUsersWithFewerThanFourReadings(date) {
	const { rows } = await pool.query(
		`SELECT users.id AS "userId", COUNT(readings.id)::int AS "readingCount"
		 FROM users
		 LEFT JOIN readings ON readings.user_id = users.id AND readings.date = $1
		 GROUP BY users.id
		 HAVING COUNT(readings.id) < 4
		 ORDER BY users.id`,
		[date],
	);
	return rows;
}

export async function findReadingsPage(userId, from, to, limit, offset) {
	const filter = `user_id = $1
		AND ($2::date IS NULL OR date >= $2)
		AND ($3::date IS NULL OR date <= $3)`;
	const [countResult, readingsResult] = await Promise.all([
		pool.query(`SELECT COUNT(*)::int AS total FROM readings WHERE ${filter}`, [userId, from, to]),
		pool.query(
			`SELECT ${readingColumns} FROM readings WHERE ${filter}
			 ORDER BY date, CASE slot
				 WHEN 'morning_fasting' THEN 1
				 WHEN 'after_breakfast' THEN 2
				 WHEN 'after_lunch' THEN 3
				 WHEN 'after_dinner' THEN 4
			 END
			 LIMIT $4 OFFSET $5`,
			[userId, from, to, limit, offset],
		),
	]);
	return { readings: readingsResult.rows, total: countResult.rows[0].total };
}

export async function findReadingById(userId, id) {
	const { rows } = await pool.query(
		`SELECT ${readingColumns} FROM readings WHERE user_id = $1 AND id = $2`,
		[userId, id],
	);
	return rows[0] ?? null;
}

export async function createReading({ userId, date, slot, value }) {
	const { rows } = await pool.query(
		`INSERT INTO readings (user_id, date, slot, value)
		 VALUES ($1, $2, $3, $4)
		 RETURNING ${readingColumns}`,
		[userId, date, slot, value],
	);
	return rows[0];
}

export async function updateReading({ userId, id, date, slot, value }) {
	const { rows } = await pool.query(
		`UPDATE readings
		 SET date = $3, slot = $4::varchar(32), value = $5,
			 recorded_at = CASE WHEN readings.date <> $3 OR readings.slot <> $4::varchar(32)
				 THEN NOW() ELSE readings.recorded_at END
		 WHERE user_id = $1 AND id = $2
		 RETURNING ${readingColumns}`,
		[userId, id, date, slot, value],
	);
	return rows[0] ?? null;
}

export async function deleteReading(userId, id) {
	const result = await pool.query(
		"DELETE FROM readings WHERE user_id = $1 AND id = $2",
		[userId, id],
	);
	return result.rowCount > 0;
}