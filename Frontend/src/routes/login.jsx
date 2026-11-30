import { Link, createFileRoute, useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';
import AuthCard from '@/components/auth/AuthCard';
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
    useEffect(() => {
        if (ready && user)
            navigate({ to: '/dashboard', replace: true });
    }, [ready, user, navigate]);
    return (<AuthCard title="Welcome back" subtitle="Log in to see your glucose readings." footer={<>
          Don&apos;t have an account?{' '}
          <Link to="/register" className="font-medium text-primary hover:underline">
            Register
          </Link>
        </>}>
      <LoginForm onSubmit={login}/>
      <p className="mt-5 rounded-xl bg-primary-soft px-3.5 py-2.5 text-xs text-accent-foreground">
        Demo account: <strong>demo@sweety.app</strong> / <strong>password123</strong>
      </p>
    </AuthCard>);
}
