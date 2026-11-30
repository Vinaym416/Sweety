import FieldError from './FieldError';
import { fieldClass } from './fieldStyles';
export default function TextField({ id, label, error, hint, className, ...inputProps }) {
    const errorId = `${id}-error`;
    return (<div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
      </label>
      <input id={id} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} className={fieldClass(Boolean(error))} {...inputProps}/>
      {hint && !error && <p className="mt-1.5 text-xs text-muted-foreground">{hint}</p>}
      <FieldError id={errorId} message={error}/>
    </div>);
}
