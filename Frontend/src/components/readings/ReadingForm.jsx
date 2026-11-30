import { useState } from 'react';
import Alert from '@/components/common/Alert';
import Button from '@/components/common/Button';
import SelectField from '@/components/common/SelectField';
import TextField from '@/components/common/TextField';
import { GLUCOSE_MAX, GLUCOSE_MIN, SLOTS } from '@/constants/readings';
import { todayISO } from '@/utils/date';
import { validateReadingFields } from '@/utils/readingRules';
export default function ReadingForm({ initialValues, submitLabel = 'Save', onSubmit, onCancel }) {
    const [values, setValues] = useState({
        date: initialValues?.date ?? todayISO(),
        slot: initialValues?.slot ?? '',
        value: initialValues?.value != null ? String(initialValues.value) : '',
    });
    const [errors, setErrors] = useState({});
    const [formError, setFormError] = useState('');
    const [saving, setSaving] = useState(false);
    const update = (field) => (e) => {
        setValues((v) => ({ ...v, [field]: e.target.value }));
        setErrors((er) => ({ ...er, [field]: undefined }));
        setFormError('');
    };
    async function handleSubmit(e) {
        e.preventDefault();
        const found = validateReadingFields(values);
        setErrors(found);
        setFormError('');
        if (Object.keys(found).length)
            return;
        setSaving(true);
        try {
            await onSubmit({ ...values, value: Number(values.value) });
        }
        catch (err) {
            const fe = err.fieldErrors || {};
            setErrors(fe);
            setFormError(fe.form || (Object.keys(fe).length ? '' : err.message));
            setSaving(false);
        }
    }
    return (<form onSubmit={handleSubmit} noValidate className="space-y-4">
      <Alert>{formError}</Alert>
      <TextField id="reading-date" label="Date" type="date" max={todayISO()} value={values.date} onChange={update('date')} error={errors.date}/>
      <SelectField id="reading-slot" label="Time slot" placeholder="Select a time slot" options={SLOTS.map((s) => ({ value: s.id, label: s.label }))} value={values.slot} onChange={update('slot')} error={errors.slot}/>
      <TextField id="reading-value" label="Glucose value (mg/dl)" type="number" inputMode="numeric" min={GLUCOSE_MIN} max={GLUCOSE_MAX} step={1} placeholder="e.g. 110" hint={`Whole number between ${GLUCOSE_MIN} and ${GLUCOSE_MAX}`} value={values.value} onChange={update('value')} error={errors.value}/>
      <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
        <Button variant="secondary" onClick={onCancel} disabled={saving}>
          Cancel
        </Button>
        <Button type="submit" loading={saving}>
          {submitLabel}
        </Button>
      </div>
    </form>);
}
