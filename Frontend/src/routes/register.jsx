import { Link, createFileRoute, useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';
import AuthCard from '@/components/auth/AuthCard';
import FullPageLoader from '@/components/common/FullPageLoader';
import RegisterForm from '@/components/auth/RegisterForm';
import { useAuth } from '@/context/AuthContext';
export const Route = createFileRoute('/register')({
    head: () => ({
        meta: [
            { title: 'Create account — Sweety' },
            { name: 'description', content: 'Create a free Sweety account to track your blood glucose.' },
            { property: 'og:title', content: 'Create account — Sweety' },
            { property: 'og:description', content: 'Create a free Sweety account to track your blood glucose.' },
            { property: 'og:type', content: 'website' },
            { name: 'twitter:card', content: 'summary' },
        ],
    }),
    component: RegisterPage,
});
function RegisterPage() {
    const { user, ready, register } = useAuth();
    const navigate = useNavigate();
    useEffect(() => {
        if (ready && user)
            navigate({ to: '/dashboard', replace: true });
    }, [ready, user, navigate]);
    if (!ready || user)
      return <FullPageLoader />;
    return (<AuthCard title="Create your account" subtitle="Create a patient account to track your blood glucose." footer={<>
          Already have an account?{' '}
          <Link to="/login" className="font-medium text-primary hover:underline">
            Login
          </Link>
        </>}>
      <RegisterForm onSubmit={register}/>
    </AuthCard>);
}
