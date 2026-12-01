import "dotenv/config";
import bcrypt from "bcryptjs";
import { pool } from "../src/config/database.js";
import { initializeReadingsTable } from "../src/models/reading.js";
import { initializeUsersTable } from "../src/models/user.js";

const email = (process.env.DEMO_EMAIL || "demo@sweety.app").trim().toLowerCase();
const password = process.env.DEMO_PASSWORD || "DemoPass123!";
const fullName = process.env.DEMO_FULL_NAME || "Sweety Demo";
const slots = [
	{ id: "morning_fasting", min: 82, range: 48 },
	{ id: "after_breakfast", min: 118, range: 65 },
	{ id: "after_lunch", min: 112, range: 64 },
	{ id: "after_dinner", min: 120, range: 72 },
];

try {
	await initializeUsersTable();
	await initializeReadingsTable();

	let { rows } = await pool.query("SELECT id FROM users WHERE email = $1", [email]);
	let createdUser = false;
	const passwordHash = await bcrypt.hash(password, 12);
	if (!rows[0]) {
		const result = await pool.query(
			`INSERT INTO users (full_name, email, password_hash)
			 VALUES ($1, $2, $3)
			 ON CONFLICT (email) DO NOTHING
			 RETURNING id`,
			[fullName, email, passwordHash],
		);
		rows = result.rows.length ? result.rows : (await pool.query(
			"SELECT id FROM users WHERE email = $1",
			[email],
		)).rows;
		createdUser = result.rows.length > 0;
	}

	const userId = rows[0].id;
	if (!createdUser) {
		await pool.query("UPDATE users SET password_hash = $1 WHERE id = $2", [passwordHash, userId]);
	}
	const today = new Date();
	let insertedReadings = 0;
	for (let daysAgo = 59; daysAgo >= 0; daysAgo -= 1) {
		const date = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() - daysAgo))
			.toISOString()
			.slice(0, 10);
		for (const [slotIndex, slot] of slots.entries()) {
			const value = slot.min + ((daysAgo * 17 + slotIndex * 23) % slot.range);
			const result = await pool.query(
				`INSERT INTO readings (user_id, date, slot, value)
				 VALUES ($1, $2, $3, $4)
				 ON CONFLICT (user_id, date, slot) DO NOTHING`,
				[userId, date, slot.id, value],
			);
			insertedReadings += result.rowCount;
		}
	}

	console.info(`Demo user ${createdUser ? "created" : "reused"}: ${email}`);
	console.info(`Demo login: ${email} / ${password}`);
	console.info(`Inserted ${insertedReadings} readings; existing readings were left unchanged.`);
} catch (error) {
	console.error(error.message);
	process.exitCode = 1;
} finally {
	await pool.end();
}