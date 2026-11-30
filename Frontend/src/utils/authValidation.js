const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
function validateEmail(email) {
    const v = email.trim();
    if (!v)
        return 'Email is required.';
    if (v.length > 255 || !EMAIL_RE.test(v))
        return 'Enter a valid email address.';
    return null;
}
export function validateLogin({ email, password }) {
    const errors = {};
    const e = validateEmail(email);
    if (e)
        errors.email = e;
    if (!password)
        errors.password = 'Password is required.';
    else if (password.length > 72)
        errors.password = 'Password must be 72 characters or fewer.';
    return errors;
}
export function validateRegister({ fullName, email, password, confirmPassword }) {
    const errors = {};
    const name = fullName.trim();
    if (!name)
        errors.fullName = 'Full name is required.';
    else if (name.length < 2)
        errors.fullName = 'Full name must be at least 2 characters.';
    else if (name.length > 100)
        errors.fullName = 'Full name must be under 100 characters.';
    const e = validateEmail(email);
    if (e)
        errors.email = e;
    if (!password)
        errors.password = 'Password is required.';
    else if (password.length < 6)
        errors.password = 'Password must be at least 6 characters.';
    else if (password.length > 72)
        errors.password = 'Password must be 72 characters or fewer.';
    if (!confirmPassword)
        errors.confirmPassword = 'Please confirm your password.';
    else if (password && confirmPassword !== password)
        errors.confirmPassword = 'Passwords do not match.';
    return errors;
}
