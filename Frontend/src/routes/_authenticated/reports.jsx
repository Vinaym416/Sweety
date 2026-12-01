import { createFileRoute } from '@tanstack/react-router';
import { useState } from 'react';
import PageHeader from '@/components/common/PageHeader';
import { ReportSkeleton } from '@/components/common/Skeleton';
import StateMessage from '@/components/common/StateMessage';
import DateSelector from '@/components/readings/DateSelector';
import ReportSummary from '@/components/reports/ReportSummary';
import ReportTabs from '@/components/reports/ReportTabs';
import { useSelectedDate } from '@/context/SelectedDateContext';
import { useReports } from '@/hooks/useReports';
import { formatLongDate, formatMonth, formatShortDate } from '@/utils/date';
export const Route = createFileRoute('/_authenticated/reports')({
    head: () => ({
        meta: [
            { title: 'Reports — Sweety' },
            { name: 'description', content: 'Daily, month-to-date and previous month glucose reports.' },
            { property: 'og:title', content: 'Reports — Sweety' },
            { property: 'og:description', content: 'Daily, month-to-date and previous month glucose reports.' },
            { property: 'og:type', content: 'website' },
            { name: 'twitter:card', content: 'summary' },
        ],
    }),
    component: ReportsPage,
});
function ReportsPage() {
    const { selectedDate, setSelectedDate } = useSelectedDate();
    const { reports, loading, error, reload } = useReports(selectedDate);
    const [tab, setTab] = useState('daily');
    let content = null;
    if (error) {
        content = <StateMessage type="error" title="Couldn't load reports" message={error} actionLabel="Try again" onAction={reload}/>;
    }
    else if (loading || !reports) {
        content = <ReportSkeleton />;
    }
    else if (tab === 'daily') {
        content = (<ReportSummary title="Daily report" rangeLabel={formatLongDate(selectedDate)} report={reports.daily} showReadings emptyMessage={`No readings were recorded on ${formatShortDate(selectedDate)}.`}/>);
    }
    else if (tab === 'monthToDate') {
        content = (<ReportSummary title="Month-to-date report" rangeLabel={`${formatShortDate(reports.monthToDate.from)} – ${formatShortDate(reports.monthToDate.to)}`} report={reports.monthToDate} showMonthlyChart showPagedReadings/>);
    }
    else {
        content = (<ReportSummary title={`Previous month report · ${formatMonth(reports.previousMonth.from)}`} rangeLabel={`${formatShortDate(reports.previousMonth.from)} – ${formatShortDate(reports.previousMonth.to)}`} report={reports.previousMonth} emptyMessage={`No readings were recorded in ${formatMonth(reports.previousMonth.from)}.`} showMonthlyChart showPagedReadings/>);
    }
    return (<>
        <PageHeader title="Reports" description={"Summaries based on the selected date."} className="mb-0" actions={<div className="hidden sm:flex"><DateSelector id="reports-date" value={selectedDate} onChange={setSelectedDate}/></div>}/>
            <div className="mb-3 overflow-x-auto">
        <ReportTabs active={tab} onChange={setTab}/>
      </div>
      {content}
    </>);
}
