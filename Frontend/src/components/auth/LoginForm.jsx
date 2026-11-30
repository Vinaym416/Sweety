import { useState } from 'react';
import Alert from '@/components/common/Alert';
import Button from '@/components/common/Button';
import TextField from '@/components/common/TextField';
import { validateLogin } from '@/utils/authValidation';
export default function LoginForm({ onSubmit }) {
    const [values, setValues] = useState({ email: '', password: '' });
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
        const found = validateLogin(values);
        setErrors(found);
        if (Object.keys(found).length)
            return;
        setSubmitting(true);
        try {
            await onSubmit({ email: values.email.trim(), password: values.password });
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
      <TextField id="login-email" label="Email" type="email" autoComplete="email" placeholder="you@example.com" value={values.email} onChange={update('email')} error={errors.email}/>
      <TextField id="login-password" label="Password" type="password" autoComplete="current-password" placeholder="Your password" value={values.password} onChange={update('password')} error={errors.password}/>
      <Button type="submit" className="w-full" loading={submitting}>
        Login
      </Button>
    </form>);
}
