import { request } from './api';

export async function getAssignedPatients() {
    return request('/doctor/patients');
}

export async function getAssignedPatientReport(patientId, type, date) {
    return request(`/doctor/patients/${patientId}/reports/${type}`, { params: { date } });
}