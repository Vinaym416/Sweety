import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
const VARIANTS = {
    primary: 'bg-linear-to-r from-primary to-secondary text-primary-foreground shadow-md shadow-primary/25 hover:shadow-lg hover:shadow-primary/30 hover:brightness-105 active:scale-[0.98]',
    secondary: 'border border-border bg-card text-foreground hover:bg-muted',
    ghost: 'text-muted-foreground hover:bg-muted hover:text-foreground',
    danger: 'bg-destructive text-destructive-foreground hover:bg-destructive/90',
    dangerGhost: 'text-destructive hover:bg-destructive/10',
};
const SIZES = {
    sm: 'h-9 px-3 text-sm gap-1.5',
    md: 'h-11 px-4 text-sm gap-2',
    icon: 'h-9 w-9',
};
export default function Button({ variant = 'primary', size = 'md', loading = false, disabled, className, children, type = 'button', ...props }) {
    return (<button type={type} disabled={disabled || loading} className={cn('inline-flex shrink-0 items-center justify-center rounded-xl font-medium transition-all duration-200', 'focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring/40', 'disabled:cursor-not-allowed disabled:opacity-60', VARIANTS[variant], SIZES[size], className)} {...props}>
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true"/>}
      {children}
    </button>);
}
