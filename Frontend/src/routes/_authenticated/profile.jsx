import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { LogOut, Mail, User } from 'lucide-react';
import Button from '@/components/common/Button';
import PageHeader from '@/components/common/PageHeader';
import { useAuth } from '@/context/AuthContext';
export const Route = createFileRoute('/_authenticated/profile')({
    head: () => ({
        meta: [
            { title: 'Profile — Sweety' },
            { name: 'description', content: 'Your Sweety account details.' },
            { property: 'og:title', content: 'Profile — Sweety' },
            { property: 'og:description', content: 'Your Sweety account details.' },
            { property: 'og:type', content: 'website' },
            { name: 'twitter:card', content: 'summary' },
        ],
    }),
    component: ProfilePage,
});
function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  async function handleLogout() {
    await logout();
    navigate({ to: '/login', replace: true });
  }
    const initials = user.fullName
        .split(' ')
        .map((p) => p[0])
        .join('')
        .slice(0, 2)
        .toUpperCase();
    return (<>
      <PageHeader title="Profile" description="Your account details."/>
      <div className="max-w-xl rounded-3xl border border-border/70 bg-card/85 p-6 shadow-xl shadow-primary/10 backdrop-blur-xl animate-in fade-in slide-in-from-bottom-3 duration-500">
        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-primary-soft text-lg font-bold text-primary">
            {initials}
          </span>
          <div className="min-w-0">
            <p className="truncate text-lg font-semibold text-foreground">{user.fullName}</p>
            <p className="truncate text-sm text-muted-foreground">{user.email}</p>
          </div>
        </div>
        <dl className="mt-6 divide-y divide-border border-t border-border">
          <div className="flex items-center gap-3 py-4">
            <User className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true"/>
            <dt className="w-24 shrink-0 text-sm text-muted-foreground">Full name</dt>
            <dd className="min-w-0 truncate text-sm font-medium text-foreground">{user.fullName}</dd>
          </div>
          <div className="flex items-center gap-3 py-4">
            <Mail className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true"/>
            <dt className="w-24 shrink-0 text-sm text-muted-foreground">Email</dt>
            <dd className="min-w-0 truncate text-sm font-medium text-foreground">{user.email}</dd>
          </div>
        </dl>
        <div className="mt-2 border-t border-border pt-5 lg:hidden">
          <Button variant="dangerGhost" onClick={handleLogout}>
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Log out
          </Button>
        </div>
      </div>
    </>);
}
