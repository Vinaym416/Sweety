import { Outlet, createFileRoute, useNavigate, useRouterState } from '@tanstack/react-router';
import { useEffect } from 'react';
import FullPageLoader from '@/components/common/FullPageLoader';
import AppShell from '@/components/layout/AppShell';
import { useAuth } from '@/context/AuthContext';
import { SelectedDateProvider } from '@/context/SelectedDateContext';
export const Route = createFileRoute('/_authenticated')({
    component: AuthenticatedLayout,
});
function AuthenticatedLayout() {
    const { user, ready } = useAuth();
    const navigate = useNavigate();
    const pathname = useRouterState({ select: (state) => state.location.pathname });
    useEffect(() => {
        if (ready && !user)
            navigate({ to: '/login', replace: true });
      else if (ready && user?.role === 'doctor' && !pathname.startsWith('/doctor') && pathname !== '/profile')
        navigate({ to: '/doctor', replace: true });
      else if (ready && user?.role !== 'doctor' && pathname.startsWith('/doctor'))
        navigate({ to: '/dashboard', replace: true });
    }, [ready, user, navigate, pathname]);
    if (!ready || !user)
        return <FullPageLoader />;
    return (<SelectedDateProvider>
      <AppShell>
        <Outlet />
      </AppShell>
    </SelectedDateProvider>);
}
