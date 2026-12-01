import { Activity, Hash, TrendingDown, TrendingUp } from 'lucide-react';
import { GLUCOSE_UNIT } from '@/constants/readings';
function SummaryCard({ label, value, unit, icon: Icon, index = 0, className = '', featured = false, stackOnMobile = false }) {
  return (<div style={{ animationDelay: `${index * 70}ms` }} className={`group relative ${stackOnMobile ? 'min-w-0 snap-none' : 'min-w-[78vw] snap-center'} overflow-hidden rounded-3xl border p-5 transition-all duration-300 animate-in fade-in slide-in-from-bottom-2 fill-mode-both hover:-translate-y-1 hover:shadow-xl sm:min-w-0 ${featured
            ? 'border-primary/15 bg-linear-to-br from-primary-soft via-card to-secondary-soft shadow-lg shadow-primary/10'
            : 'border-border bg-card shadow-xs hover:border-primary/30 hover:shadow-primary/10'} ${className}`}>
      <div className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-primary/10 transition-transform duration-500 group-hover:scale-150" aria-hidden="true"/>
      <div className="relative flex items-center justify-between gap-2">
        <p className="text-sm font-medium text-muted-foreground">{label}</p>
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-primary to-secondary text-primary-foreground shadow-md shadow-primary/25 transition-transform duration-300 group-hover:rotate-3 group-hover:scale-105">
          <Icon className="h-4 w-4" aria-hidden="true"/>
        </span>
      </div>
      <p className="relative mt-4 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
        {value ?? '—'}
        {value != null && unit && <span className="ml-1 text-sm font-medium text-muted-foreground">{unit}</span>}
      </p>
    </div>);
}
export default function SummaryCards({ summary, stackOnMobile = false }) {
    return (<div className={`${stackOnMobile ? 'grid grid-cols-1 overflow-visible pb-0' : 'flex snap-x snap-mandatory overflow-x-auto pb-3'} gap-3 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:pb-0 lg:grid-cols-3`}>
      <SummaryCard label="Highest" value={summary.highest} unit={GLUCOSE_UNIT} icon={TrendingUp} index={0} featured className="lg:col-span-2" stackOnMobile={stackOnMobile}/>
      <SummaryCard label="Lowest" value={summary.lowest} unit={GLUCOSE_UNIT} icon={TrendingDown} index={1} stackOnMobile={stackOnMobile}/>
      <SummaryCard label="Average" value={summary.average != null ? summary.average.toFixed(1) : null} unit={GLUCOSE_UNIT} icon={Activity} index={2} stackOnMobile={stackOnMobile}/>
      <SummaryCard label="Total readings" value={summary.total} icon={Hash} index={3} className="lg:col-span-2" stackOnMobile={stackOnMobile}/>
    </div>);
}
