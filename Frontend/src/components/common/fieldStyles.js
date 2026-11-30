export const fieldClass = (hasError) => [
    'h-11 w-full rounded-xl border bg-card px-3.5 text-sm text-foreground placeholder:text-subtle',
    'transition-colors focus:outline-hidden focus:ring-3',
    hasError
        ? 'border-destructive focus:ring-destructive/20'
        : 'border-input focus:border-ring focus:ring-ring/20',
].join(' ');
