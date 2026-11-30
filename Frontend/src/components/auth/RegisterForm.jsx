import { useState } from 'react';
import Alert from '@/components/common/Alert';
import Button from '@/components/common/Button';
import TextField from '@/components/common/TextField';
import { validateRegister } from '@/utils/authValidation';
const EMPTY = { fullName: '', email: '', password: '', confirmPassword: '' };
export default function RegisterForm({ onSubmit }) {
    const [values, setValues] = useState(EMPTY);
    const [errors, setErrors] = useState({});
    const [formError, setFormError] = useState('');
    const [submitting, setSubmitting] = useState(false);
    const update = (field) => (e) => {
        setValues((v) => ({ ...v, [field]: e.target.value }));
        setErrors((er) => ({ ...er, [field]: undefined }));
    };
    async function handleSubmit(e) {
        e.preventDefault();
        setFormError('');
        const found = validateRegister(values);
        setErrors(found);
        if (Object.keys(found).length)
            return;
        setSubmitting(true);
        try {
            await onSubmit({
                fullName: values.fullName.trim(),
                email: values.email.trim(),
                password: values.password,
            });
        }
        catch (err) {
            setFormError(err.message);
            if (err.fieldErrors)
                setErrors(err.fieldErrors);
        }
        finally {
            setSubmitting(false);
        }
    }
    return (<form onSubmit={handleSubmit} noValidate className="space-y-4">
      <Alert>{formError}</Alert>
      <TextField id="reg-name" label="Full name" autoComplete="name" placeholder="Jane Doe" value={values.fullName} onChange={update('fullName')} error={errors.fullName}/>
      <TextField id="reg-email" label="Email" type="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={update('email')} error={errors.email}/>
      <TextField id="reg-password" label="Password" type="password" autoComplete="new-password" placeholder="At least 6 characters" value={values.password} onChange={update('password')} error={errors.password}/>
      <TextField id="reg-confirm" label="Confirm password" type="password" autoComplete="new-password" placeholder="Repeat your password" value={values.confirmPassword} onChange={update('confirmPassword')} error={errors.confirmPassword}/>
      <Button type="submit" className="w-full" loading={submitting}>
        Register
      </Button>
    </form>);
}
