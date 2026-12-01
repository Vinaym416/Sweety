import StateMessage from '@/components/common/StateMessage';
import SummaryCards from '@/components/readings/SummaryCards';
import MonthlyReadingsChart from '@/components/reports/MonthlyReadingsChart';
import PaginatedReportReadings from '@/components/reports/PaginatedReportReadings';
import { GLUCOSE_UNIT, getSlotLabel } from '@/constants/readings';
import { formatShortDate } from '@/utils/date';
export default function ReportSummary({ title, rangeLabel, report, showReadings = false, showPagedReadings = false, showMonthlyChart = false, emptyMessage, stackOnMobile = false }) {
    const hasData = report.summary.total > 0;
    return (<section aria-label={title} className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-foreground">{title}</h2>
        <p className="text-sm text-muted-foreground">{rangeLabel}</p>
      </div>

      {hasData ? (<>
          <SummaryCards summary={report.summary} stackOnMobile={stackOnMobile}/>
          {showMonthlyChart && <MonthlyReadingsChart report={report} title={title}/>}
          {showReadings && (<div className="overflow-hidden rounded-2xl border border-border bg-card">
              <h3 className="border-b border-border bg-muted px-4 py-3 text-sm font-semibold text-foreground">
                Readings
              </h3>
              <ul className="divide-y divide-border">
                {report.readings.map((r) => (<li key={r.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3">
                    <span className="min-w-0 truncate text-sm text-foreground">{getSlotLabel(r.slot)}</span>
                    <span className="text-sm font-semibold text-foreground">
                      {r.value} <span className="font-normal text-muted-foreground">{GLUCOSE_UNIT}</span>
                    </span>
                  </li>))}
              </ul>
            </div>)}
          {showPagedReadings && <PaginatedReportReadings key={`${report.from}-${report.to}`} from={report.from} to={report.to}/>}
        </>) : (<StateMessage type="empty" title="No readings yet" message={emptyMessage || `There are no readings between ${formatShortDate(report.from)} and ${formatShortDate(report.to)}.`}/>)}
    </section>);
}
