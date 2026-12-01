import { pool } from "../config/database.js";

export async function initializeUsersTable() {
	await pool.query(`
		CREATE TABLE IF NOT EXISTS users (
			id BIGSERIAL PRIMARY KEY,
			full_name VARCHAR(100) NOT NULL,
			email VARCHAR(255) NOT NULL UNIQUE,
			password_hash TEXT NOT NULL,
			role VARCHAR(16) NOT NULL DEFAULT 'patient' CHECK (role IN ('patient', 'doctor')),
			created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
		)
	`);
	await pool.query(`
		ALTER TABLE users
		ADD COLUMN IF NOT EXISTS role VARCHAR(16) NOT NULL DEFAULT 'patient'
	`);
	await pool.query(`
		DO $$ BEGIN
			IF NOT EXISTS (
				SELECT 1 FROM pg_constraint
				WHERE conname = 'users_role_check' AND conrelid = 'users'::regclass
			) THEN
				ALTER TABLE users ADD CONSTRAINT users_role_check CHECK (role IN ('patient', 'doctor'));
			END IF;
		END $$
	`);
	await pool.query(`
		CREATE TABLE IF NOT EXISTS doctor_patient_assignments (
			doctor_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
			patient_id BIGINT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
			assigned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
			PRIMARY KEY (doctor_id, patient_id),
			CHECK (doctor_id <> patient_id)
		)
	`);
	console.info("PostgreSQL connected; users table is ready.");
}

export async function findUserByEmail(email) {
	const { rows } = await pool.query(
		`SELECT id, full_name AS "fullName", email, password_hash AS "passwordHash", role
		 FROM users WHERE email = $1`,
		[email],
	);
	return rows[0] ?? null;
}

export async function findUserById(id) {
	const { rows } = await pool.query(
		`SELECT id, full_name AS "fullName", email, role FROM users WHERE id = $1`,
		[id],
	);
	return rows[0] ?? null;
}

export async function createUser({ fullName, email, passwordHash }) {
	const { rows } = await pool.query(
		`INSERT INTO users (full_name, email, password_hash)
		 VALUES ($1, $2, $3)
		 RETURNING id, full_name AS "fullName", email, role`,
		[fullName, email, passwordHash],
	);
	return rows[0];
}
