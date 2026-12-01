import "dotenv/config";
import { pool } from "../src/config/database.js";
import { initializeUsersTable } from "../src/models/user.js";

const [rawDoctorEmail, ...rawPatientEmails] = process.argv.slice(2);
const doctorEmail = rawDoctorEmail?.trim().toLowerCase();
const patientEmails = rawPatientEmails.map((email) => email.trim().toLowerCase());

try {
	if (!doctorEmail || patientEmails.length === 0) {
		throw new Error(
			"Usage: npm run provision:doctor -- doctor@example.com patient1@example.com [patient2@example.com ...]",
		);
	}
	if (new Set(patientEmails).size !== patientEmails.length) {
		throw new Error("Each patient email can only be listed once.");
	}

	await initializeUsersTable();
	const client = await pool.connect();
	try {
		await client.query("BEGIN");
		const doctorResult = await client.query(
			"SELECT id FROM users WHERE email = $1",
			[doctorEmail],
		);
		if (!doctorResult.rows[0]) {
			throw new Error(`Doctor account ${doctorEmail} does not exist; register it first.`);
		}

		const patientsResult = await client.query(
			"SELECT id, email FROM users WHERE email = ANY($1::text[]) AND role = 'patient'",
			[patientEmails],
		);
		if (patientsResult.rows.length !== patientEmails.length) {
			const found = new Set(patientsResult.rows.map((patient) => patient.email));
			const missing = patientEmails.filter((email) => !found.has(email));
			throw new Error(`Missing patient account(s) or non-patient role: ${missing.join(", ")}`);
		}

		const doctorId = doctorResult.rows[0].id;
		await client.query("UPDATE users SET role = 'doctor' WHERE id = $1", [doctorId]);
		for (const patient of patientsResult.rows) {
			await client.query(
				`INSERT INTO doctor_patient_assignments (doctor_id, patient_id)
				 VALUES ($1, $2) ON CONFLICT DO NOTHING`,
				[doctorId, patient.id],
			);
		}
		await client.query("COMMIT");
		console.info(`Provisioned doctor ${doctorEmail} with ${patientsResult.rows.length} patient assignment(s).`);
	} catch (error) {
		await client.query("ROLLBACK");
		throw error;
	} finally {
		client.release();
	}
} catch (error) {
	console.error(error.message);
	process.exitCode = 1;
} finally {
	await pool.end();
}