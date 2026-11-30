import { AlertCircle } from 'lucide-react';
export default function Alert({ children }) {
    if (!children)
        return null;
    return (<div role="alert" className="flex items-start gap-2.5 rounded-xl border border-destructive/30 bg-destructive/5 px-3.5 py-3 text-sm text-destructive">
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true"/>
      <span>{children}</span>
    </div>);
}
