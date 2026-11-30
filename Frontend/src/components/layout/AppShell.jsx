import { useNavigate } from '@tanstack/react-router';
import FloatingActionButton from '@/components/common/FloatingActionButton';
import { useAuth } from '@/context/AuthContext';
import { MobileTabBar, MobileTopBar } from './MobileNav';
import Sidebar from './Sidebar';
export default function AppShell({ children }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    async function handleLogout() {
        await logout();
        navigate({ to: '/login', replace: true });
    }
    return (<div className="relative flex min-h-screen overflow-x-clip bg-background">
      <div className="pointer-events-none fixed -left-24 top-24 h-72 w-72 rounded-full bg-primary/5 blur-3xl" aria-hidden="true"/>
      <div className="pointer-events-none fixed -right-24 bottom-24 h-80 w-80 rounded-full bg-secondary/5 blur-3xl" aria-hidden="true"/>
      <Sidebar user={user} onLogout={handleLogout}/>
      <div className="relative flex min-w-0 flex-1 flex-col">
        <MobileTopBar />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-36 pt-5 animate-in fade-in slide-in-from-bottom-1 duration-500 sm:px-6 lg:px-10 lg:pb-10 lg:pt-10">
          {children}
        </main>
      </div>
      <FloatingActionButton />
      <MobileTabBar onLogout={handleLogout}/>
    </div>);
}
