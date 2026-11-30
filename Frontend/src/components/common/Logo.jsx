import { Droplet } from 'lucide-react';
export default function Logo({ subtitle = true }) {
    return (<div className="flex items-center gap-2.5">
      <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-linear-to-br from-primary to-secondary text-primary-foreground shadow-lg shadow-primary/30">
        <Droplet className="h-5 w-5" fill="currentColor" aria-hidden="true"/>
      </span>
      <span className="leading-tight">
        <span className="block text-lg font-bold tracking-tight text-foreground">Sweety</span>
        {subtitle && <span className="block text-xs text-muted-foreground">Blood Glucose Tracker</span>}
      </span>
    </div>);
}
