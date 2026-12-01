import * as doctorService from "../services/doctorService.js";

export async function patients(req, res) {
	res.json({ patients: await doctorService.getPatients(req.userId) });
}

export async function patientReport(req, res) {
	res.json(await doctorService.getPatientReport(
		req.userId,
		req.params.patientId,
		req.params.type,
		req.query.date,
	));
}