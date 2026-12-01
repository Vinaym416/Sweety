import { Link, createFileRoute, useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';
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
  const sessionExpired = typeof window !== 'undefined'
    && new URLSearchParams(window.location.search).get('session') === 'expired';
    useEffect(() => {
        if (ready && user)
            navigate({ to: '/dashboard', replace: true });
    }, [ready, user, navigate]);
    if (!ready || user)
      return <FullPageLoader />;
    return (<AuthCard title="Welcome back" subtitle={sessionExpired ? 'Your session expired. Please log in again.' : 'Log in to see your glucose readings.'} footer={<>
          Don&apos;t have an account?{' '}
          <Link to="/register" className="font-medium text-primary hover:underline">
            Register
          </Link>
        </>}>
      <LoginForm onSubmit={login}/>
    </AuthCard>);
}
