import { findAssignedPatients, isPatientAssignedToDoctor } from "../models/doctor.js";
import { getReport } from "./reportService.js";

function httpError(status, message) {
	return Object.assign(new Error(message), { status });
}

export function getPatients(doctorId) {
	return findAssignedPatients(doctorId);
}

export async function getPatientReport(doctorId, patientId, type, date) {
	if (!(await isPatientAssignedToDoctor(doctorId, patientId))) {
		throw httpError(404, "Patient not found or not assigned to this doctor.");
	}
	return getReport(patientId, type, date);
}