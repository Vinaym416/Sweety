import { createFileRoute } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import PageHeader from '@/components/common/PageHeader';
import { ReportSkeleton } from '@/components/common/Skeleton';
import StateMessage from '@/components/common/StateMessage';
import DateSelector from '@/components/readings/DateSelector';
import ReportSummary from '@/components/reports/ReportSummary';
import ReportTabs from '@/components/reports/ReportTabs';
import { useAsync } from '@/hooks/useAsync';
import { getAssignedPatientReport, getAssignedPatients } from '@/services/doctorService';
import { formatLongDate, formatMonth, formatShortDate, todayISO } from '@/utils/date';

const REPORT_TYPES = {
    daily: 'Daily report',
    monthToDate: 'Month-to-date report',
    previousMonth: 'Previous month report',
};
const API_REPORT_TYPE = {
    daily: 'daily',
    monthToDate: 'month-to-date',
    previousMonth: 'previous-month',
};
const EMPTY_PATIENTS = [];

export const Route = createFileRoute('/_authenticated/doctor')({
    head: () => ({
        meta: [
            { title: 'Assigned Patients — Sweety' },
            { name: 'description', content: 'View reports for patients assigned to you.' },
        ],
    }),
    component: DoctorPage,
});

function DoctorPage() {
    const [selectedPatientId, setSelectedPatientId] = useState(null);
    const [selectedDate, setSelectedDate] = useState(todayISO());
    const [tab, setTab] = useState('daily');
    const patientsQuery = useAsync(getAssignedPatients, []);
    const patients = patientsQuery.data?.patients ?? EMPTY_PATIENTS;
    const reportQuery = useAsync(
        () => selectedPatientId
            ? getAssignedPatientReport(selectedPatientId, API_REPORT_TYPE[tab], selectedDate)
            : Promise.resolve(null),
        [selectedPatientId, tab, selectedDate],
    );

    useEffect(() => {
        if (patients.length > 0 && !patients.some((patient) => String(patient.id) === String(selectedPatientId))) {
            setSelectedPatientId(String(patients[0].id));
        }
    }, [patients, selectedPatientId]);

    const selectedPatient = patients.find((patient) => String(patient.id) === String(selectedPatientId));
    const report = reportQuery.data;
    const reportTitle = tab === 'previousMonth' && report
        ? `${REPORT_TYPES[tab]} · ${formatMonth(report.from)}`
        : REPORT_TYPES[tab];
    const reportRange = report
        ? tab === 'daily'
            ? formatLongDate(selectedDate)
            : `${formatShortDate(report.from)} – ${formatShortDate(report.to)}`
        : '';

    return (
        <>
            <PageHeader
                title="Assigned patients"
                description="Review reports for patients assigned to you."
                className="mb-4"
                actions={<DateSelector id="doctor-report-date" value={selectedDate} onChange={setSelectedDate} />}
            />

            {patientsQuery.error ? (
                <StateMessage
                    type="error"
                    title="Couldn't load patients"
                    message={patientsQuery.error}
                    actionLabel="Try again"
                    onAction={patientsQuery.reload}
                />
            ) : patientsQuery.loading ? (
                <ReportSkeleton />
            ) : patients.length === 0 ? (
                <StateMessage
                    type="empty"
                    title="No patients assigned"
                    message="Your assigned patients will appear here."
                />
            ) : (
                <div className="grid min-w-0 gap-6 lg:grid-cols-[minmax(14rem,0.8fr)_minmax(0,2fr)]">
                    <section aria-label="Assigned patients" className="min-w-0">
                        <h2 className="mb-3 text-sm font-semibold text-foreground">
                            Patients ({patients.length})
                        </h2>
                        <ul className="divide-y divide-border overflow-hidden rounded-xl border border-border bg-card">
                            {patients.map((patient) => {
                                const selected = String(patient.id) === String(selectedPatientId);
                                return (
                                    <li key={patient.id}>
                                        <button
                                            type="button"
                                            aria-pressed={selected}
                                            onClick={() => setSelectedPatientId(String(patient.id))}
                                            className={`w-full px-4 py-3 text-left transition-colors ${selected ? 'bg-primary-soft' : 'hover:bg-muted'}`}
                                        >
                                            <span className="block truncate text-sm font-semibold text-foreground">
                                                {patient.fullName}
                                            </span>
                                            <span className="mt-0.5 block truncate text-xs text-muted-foreground">
                                                {patient.email}
                                            </span>
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    </section>

                    <section
                        aria-label={selectedPatient ? `Reports for ${selectedPatient.fullName}` : 'Patient report'}
                        className="min-w-0 space-y-4"
                    >
                        {selectedPatient && (
                            <div>
                                <h2 className="text-lg font-semibold text-foreground">
                                    {selectedPatient.fullName}
                                </h2>
                                <p className="text-sm text-muted-foreground">{selectedPatient.email}</p>
                            </div>
                        )}
                        <div className="overflow-x-auto">
                            <ReportTabs active={tab} onChange={setTab} />
                        </div>
                        {reportQuery.error ? (
                            <StateMessage
                                type="error"
                                title="Couldn't load patient report"
                                message={reportQuery.error}
                                actionLabel="Try again"
                                onAction={reportQuery.reload}
                            />
                        ) : reportQuery.loading || !report ? (
                            <ReportSkeleton />
                        ) : (
                            <ReportSummary
                                title={reportTitle}
                                rangeLabel={reportRange}
                                report={report}
                                showReadings={tab === 'daily'}
                                showMonthlyChart={tab !== 'daily'}
                                emptyMessage="No readings were recorded in this period."
                            />
                        )}
                    </section>
                </div>
            )}
        </>
    );
}
