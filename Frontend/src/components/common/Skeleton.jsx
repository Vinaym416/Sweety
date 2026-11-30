export function Skeleton({ className = '' }) {
    return <div className={`rounded-xl bg-muted ${className}`} aria-hidden="true"/>;
}
export function SummaryCardsSkeleton() {
    return (<div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {[0, 1, 2, 3].map((item) => (<div key={item} className="rounded-3xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <Skeleton className="h-4 w-20"/>
            <Skeleton className="h-9 w-9"/>
          </div>
          <Skeleton className="mt-5 h-8 w-24"/>
        </div>))}
    </div>);
}
export function DashboardSkeleton() {
    return (<div className="animate-pulse space-y-8" role="status" aria-label="Loading readings">
      <span className="sr-only">Loading readings…</span>
      <section>
        <Skeleton className="mb-3 h-6 w-32"/>
        <SummaryCardsSkeleton />
      </section>
      <section>
        <div className="mb-3 flex items-center justify-between">
          <Skeleton className="h-6 w-32"/>
          <Skeleton className="h-4 w-20"/>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
          {[0, 1, 2, 3].map((item) => (<div key={item} className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center justify-between">
                <Skeleton className="h-4 w-24"/>
                <Skeleton className="h-5 w-16 rounded-full"/>
              </div>
              <Skeleton className="mt-5 h-9 w-28"/>
              <Skeleton className="mt-3 h-3 w-32"/>
              <Skeleton className="mt-5 h-9 w-full"/>
            </div>))}
        </div>
      </section>
    </div>);
}
export function ReportSkeleton() {
    return (<div className="animate-pulse space-y-4" role="status" aria-label="Calculating reports">
      <span className="sr-only">Calculating reports…</span>
      <div>
        <Skeleton className="h-6 w-40"/>
        <Skeleton className="mt-2 h-4 w-56"/>
      </div>
      <SummaryCardsSkeleton />
      <div className="rounded-2xl border border-border bg-card p-4">
        <Skeleton className="h-5 w-24"/>
        <div className="mt-4 space-y-3">
          {[0, 1, 2, 3].map((item) => (<Skeleton key={item} className="h-10 w-full"/>))}
        </div>
      </div>
    </div>);
}
