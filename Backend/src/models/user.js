import { pool } from "../config/database.js";

export async function initializeUsersTable() {
	await pool.query(`
		CREATE TABLE IF NOT EXISTS users (
			id BIGSERIAL PRIMARY KEY,
			full_name VARCHAR(100) NOT NULL,
			email VARCHAR(255) NOT NULL UNIQUE,
			password_hash TEXT NOT NULL,
			created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
		)
	`);
	console.info("PostgreSQL connected; users table is ready.");
}

export async function findUserByEmail(email) {
	const { rows } = await pool.query(
		`SELECT id, full_name AS "fullName", email, password_hash AS "passwordHash"
		 FROM users WHERE email = $1`,
		[email],
	);
	return rows[0] ?? null;
}

export async function findUserById(id) {
	const { rows } = await pool.query(
		`SELECT id, full_name AS "fullName", email FROM users WHERE id = $1`,
		[id],
	);
	return rows[0] ?? null;
}

export async function createUser({ fullName, email, passwordHash }) {
	const { rows } = await pool.query(
		`INSERT INTO users (full_name, email, password_hash)
		 VALUES ($1, $2, $3)
		 RETURNING id, full_name AS "fullName", email`,
		[fullName, email, passwordHash],
	);
	return rows[0];
}
