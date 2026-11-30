import { Outlet, createFileRoute, useNavigate } from '@tanstack/react-router';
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
    useEffect(() => {
        if (ready && !user)
            navigate({ to: '/login', replace: true });
    }, [ready, user, navigate]);
    if (!ready || !user)
        return <FullPageLoader />;
    return (<SelectedDateProvider>
      <AppShell>
        <Outlet />
      </AppShell>
    </SelectedDateProvider>);
}
