import { AlertCircle, Inbox, Loader2 } from 'lucide-react';
import Button from './Button';
const ICONS = { loading: Loader2, error: AlertCircle, empty: Inbox };
// One component for loading, error and empty states.
export default function StateMessage({ type = 'empty', title, message, actionLabel, onAction }) {
    const Icon = ICONS[type];
    const tone = type === 'error' ? 'bg-destructive/10 text-destructive' : 'bg-primary-soft text-primary';
    return (<div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-muted/50 px-6 py-10 text-center" role={type === 'error' ? 'alert' : 'status'}>
      <span className={`mb-3 flex h-12 w-12 items-center justify-center rounded-full ${tone}`}>
        <Icon className={`h-6 w-6 ${type === 'loading' ? 'animate-spin' : ''}`} aria-hidden="true"/>
      </span>
      {title && <p className="font-semibold text-foreground">{title}</p>}
      {message && <p className="mt-1 max-w-sm text-sm text-muted-foreground">{message}</p>}
      {actionLabel && onAction && (<Button variant="secondary" size="sm" className="mt-4" onClick={onAction}>
          {actionLabel}
        </Button>)}
    </div>);
}
