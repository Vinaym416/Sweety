import FieldError from './FieldError';
import { fieldClass } from './fieldStyles';
export default function SelectField({ id, label, error, options, placeholder, ...selectProps }) {
    const errorId = `${id}-error`;
    return (<div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
      </label>
      <select id={id} aria-invalid={Boolean(error)} aria-describedby={error ? errorId : undefined} className={fieldClass(Boolean(error))} {...selectProps}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => (<option key={o.value} value={o.value} disabled={o.disabled}>
            {o.label}
          </option>))}
      </select>
      <FieldError id={errorId} message={error}/>
    </div>);
}
