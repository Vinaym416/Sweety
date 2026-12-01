import { Link, createFileRoute, useNavigate } from '@tanstack/react-router';
import { useEffect, useState } from 'react';
import AuthCard from '@/components/auth/AuthCard';
import FullPageLoader from '@/components/common/FullPageLoader';
import LoginForm from '@/components/auth/LoginForm';
import { useAuth } from '@/context/AuthContext';
export const Route = createFileRoute('/login')({
    head: () => ({
        meta: [
            { title: 'Login — Sweety' },
            { name: 'description', content: 'Log in to Sweety to track your blood glucose readings.' },
            { property: 'og:title', content: 'Login — Sweety' },
            { property: 'og:description', content: 'Log in to Sweety to track your blood glucose readings.' },
            { property: 'og:type', content: 'website' },
            { name: 'twitter:card', content: 'summary' },
        ],
    }),
    component: LoginPage,
});
export function LoginPage() {
    const { user, ready, login } = useAuth();
    const navigate = useNavigate();
  const [loginRole, setLoginRole] = useState('patient');
  const sessionExpired = typeof window !== 'undefined'
    && new URLSearchParams(window.location.search).get('session') === 'expired';
    useEffect(() => {
        if (ready && user)
        navigate({ to: user.role === 'doctor' ? '/doctor' : '/dashboard', replace: true });
    }, [ready, user, navigate]);
    if (!ready || user)
      return <FullPageLoader />;
    return (<AuthCard title="Welcome back" subtitle={sessionExpired ? 'Your session expired. Please log in again.' : loginRole === 'doctor' ? 'Log in to view reports for your assigned patients.' : 'Log in to see your glucose readings.'} footer={loginRole === 'doctor' ? 'Doctor accounts are enabled by an administrator after credential verification.' : <>
          Don&apos;t have an account?{' '}
          <Link to="/register" className="font-medium text-primary hover:underline">
            Register
          </Link>
        </>}>
      <div className="mb-4 grid grid-cols-2 rounded-xl border border-border bg-muted p-1" role="group" aria-label="Sign in as">
        {[
            { id: 'patient', label: 'Patient' },
            { id: 'doctor', label: 'Doctor' },
        ].map((option) => (<button
          key={option.id}
          type="button"
          aria-pressed={loginRole === option.id}
          onClick={() => setLoginRole(option.id)}
          className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${loginRole === option.id ? 'bg-card text-primary shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
        >{option.label}</button>))}
      </div>
      <LoginForm onSubmit={(credentials) => login({ ...credentials, role: loginRole })}/>
    </AuthCard>);
}
