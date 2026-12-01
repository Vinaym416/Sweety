import { pool } from "../config/database.js";

export async function findAssignedPatients(doctorId) {
	const { rows } = await pool.query(
		`SELECT users.id, users.full_name AS "fullName", users.email,
			 assignments.assigned_at AS "assignedAt"
		 FROM doctor_patient_assignments AS assignments
		 JOIN users ON users.id = assignments.patient_id
		 WHERE assignments.doctor_id = $1 AND users.role = 'patient'
		 ORDER BY users.full_name, users.id`,
		[doctorId],
	);
	return rows;
}

export async function isPatientAssignedToDoctor(doctorId, patientId) {
	const { rows } = await pool.query(
		`SELECT 1
		 FROM doctor_patient_assignments AS assignments
		 JOIN users AS doctor ON doctor.id = assignments.doctor_id AND doctor.role = 'doctor'
		 JOIN users AS patient ON patient.id = assignments.patient_id AND patient.role = 'patient'
		 WHERE assignments.doctor_id = $1 AND assignments.patient_id = $2`,
		[doctorId, patientId],
	);
	return rows.length > 0;
}