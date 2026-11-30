const TABS = [
    { id: 'daily', label: 'Daily' },
    { id: 'monthToDate', label: 'Month to date' },
    { id: 'previousMonth', label: 'Previous month' },
];
export default function ReportTabs({ active, onChange }) {
    return (<div role="tablist" aria-label="Report type" className="inline-flex min-w-max rounded-2xl border border-border/70 bg-muted/80 p-1.5 shadow-inner backdrop-blur">
      {TABS.map((t) => {
            const selected = active === t.id;
            return (<button key={t.id} type="button" role="tab" aria-selected={selected} onClick={() => onChange(t.id)} className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-300 active:scale-95 sm:px-5 ${selected
                    ? 'bg-card text-primary shadow-md shadow-primary/10'
                    : 'text-muted-foreground hover:bg-card/50 hover:text-foreground'}`}>
            {t.label}
          </button>);
        })}
    </div>);
}
