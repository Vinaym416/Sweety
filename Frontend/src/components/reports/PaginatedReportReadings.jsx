import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Button from '@/components/common/Button';
import StateMessage from '@/components/common/StateMessage';
import { GLUCOSE_UNIT, getSlotLabel } from '@/constants/readings';
import { useAsync } from '@/hooks/useAsync';
import { getReadingsPage } from '@/services/readingService';
import { formatShortDate } from '@/utils/date';
const PAGE_SIZE = 20;

export default function PaginatedReportReadings({ from, to }) {
    const [page, setPage] = useState(1);
    const { data, loading, error, reload } = useAsync(
        () => getReadingsPage(from, to, page, PAGE_SIZE),
        [from, to, page],
    );
    const readings = data?.data ?? [];
    const pagination = data?.pagination;
    const firstItem = pagination?.total ? (page - 1) * PAGE_SIZE + 1 : 0;
    const lastItem = Math.min(page * PAGE_SIZE, pagination?.total ?? 0);

    return (<section className="overflow-hidden rounded-xl border border-border bg-card" aria-label="Readings in this report" aria-busy={loading}>
      <div className="flex items-center justify-between gap-3 border-b border-border bg-muted px-4 py-3">
        <h3 className="text-sm font-semibold text-foreground">Readings</h3>
        {pagination && <span className="text-xs text-muted-foreground">{pagination.total} total</span>}
      </div>

      {error ? <div className="p-4"><StateMessage type="error" title="Couldn't load readings" message={error} actionLabel="Try again" onAction={reload}/></div> : null}
      {loading && !data ? <div className="px-4 py-8 text-center text-sm text-muted-foreground" role="status">Loading readings…</div> : null}
      {data && readings.length === 0 ? <div className="px-4 py-8 text-center text-sm text-muted-foreground">No readings in this period.</div> : null}
      {readings.length > 0 && (<ul className="divide-y divide-border">
          {readings.map((reading) => (<li key={reading.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 px-4 py-3">
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">{formatShortDate(reading.date)}</p>
                <p className="truncate text-sm font-medium text-foreground">{getSlotLabel(reading.slot)}</p>
              </div>
              <p className="whitespace-nowrap text-sm font-semibold text-foreground">
                {reading.value} <span className="font-normal text-muted-foreground">{GLUCOSE_UNIT}</span>
              </p>
            </li>))}
        </ul>)}

      {pagination && pagination.totalPages > 1 && (<div className="flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-3">
          <p className="text-xs text-muted-foreground" aria-live="polite">
            Showing {firstItem}–{lastItem} of {pagination.total}
          </p>
          <div className="flex items-center gap-2">
            <Button variant="secondary" size="sm" disabled={!pagination.hasPrevious || loading} onClick={() => setPage((current) => current - 1)} aria-label="Previous readings page">
              <ChevronLeft className="h-4 w-4"/> Previous
            </Button>
            <span className="min-w-16 text-center text-xs text-muted-foreground">{page} / {pagination.totalPages}</span>
            <Button variant="secondary" size="sm" disabled={!pagination.hasNext || loading} onClick={() => setPage((current) => current + 1)} aria-label="Next readings page">
              Next <ChevronRight className="h-4 w-4"/>
            </Button>
          </div>
        </div>)}
    </section>);
}
