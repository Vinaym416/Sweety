import "dotenv/config";
import { randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import { pool } from "../src/config/database.js";
import { initializeUsersTable } from "../src/models/user.js";

const [rawDoctorEmail, rawFullName] = process.argv.slice(2);
const doctorEmail = rawDoctorEmail?.trim().toLowerCase();
const fullName = process.env.DOCTOR_FULL_NAME?.trim()
	|| rawFullName?.trim()
	|| doctorEmail?.split("@")[0].replace(/[._-]+/g, " ");

try {
	if (!doctorEmail || !doctorEmail.includes("@")) {
		throw new Error("Usage: npm run create:doctor -- doctor@example.com [\"Doctor Name\"]");
	}
	if (!fullName || fullName.length < 2 || fullName.length > 100) {
		throw new Error("Doctor name must be between 2 and 100 characters.");
	}

	await initializeUsersTable();
	const existingDoctor = await pool.query("SELECT id FROM users WHERE email = $1", [doctorEmail]);
	if (existingDoctor.rows[0]) {
		throw new Error(`Account ${doctorEmail} already exists; use provision:doctor only when assigning patients.`);
	}

	const temporaryPassword = "testpass";
	const passwordHash = await bcrypt.hash(temporaryPassword, 12);
	await pool.query(
		`INSERT INTO users (full_name, email, password_hash, role)
		 VALUES ($1, $2, $3, 'doctor')`,
		[fullName, doctorEmail, passwordHash],
	);
	console.info(`Created doctor account: ${doctorEmail}`);
	console.info(`Temporary password (copy it now): ${temporaryPassword}`);
	console.info("Verify the doctor's credentials through the appropriate medical regulator before granting access.");
} catch (error) {
	console.error(error.message);
	process.exitCode = 1;
} finally {
	await pool.end();
}