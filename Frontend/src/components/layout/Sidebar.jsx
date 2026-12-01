import { Link } from '@tanstack/react-router';
import { LogOut } from 'lucide-react';
import Logo from '@/components/common/Logo';
import { getNavItems } from './navItems';
const linkBase = 'relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200';
export default function Sidebar({ user, onLogout }) {
    return (<aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-border bg-muted lg:flex">
      <div className="px-5 py-6">
        <Logo />
      </div>
      <nav aria-label="Main" className="flex-1 space-y-1 px-3">
        {getNavItems(user?.role).filter(({ to }) => to !== '/profile').map(({ to, label, icon: Icon }) => (<Link key={to} to={to} className={`${linkBase} text-muted-foreground hover:translate-x-0.5 hover:bg-card hover:text-foreground`} activeProps={{
                className: `${linkBase} bg-card text-primary shadow-sm before:absolute before:left-0 before:top-2 before:bottom-2 before:w-1 before:rounded-r-full before:bg-linear-to-b before:from-primary before:to-secondary`,
            }}>
            <Icon className="h-5 w-5" aria-hidden="true"/>
            {label}
          </Link>))}
      </nav>
      <div className="px-3 pb-2">
        <button type="button" onClick={onLogout} className={`${linkBase} w-full text-muted-foreground hover:bg-destructive/10 hover:text-destructive`}>
          <LogOut className="h-5 w-5" aria-hidden="true"/>
          Logout
        </button>
      </div>
      {user && (<div className="m-3 rounded-2xl border border-border bg-card p-2 shadow-xs">
          <Link to="/profile" aria-label={`Open profile for ${user.fullName}`} className="flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-muted/70 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-primary to-secondary text-sm font-bold text-primary-foreground">
              {user.fullName.charAt(0).toUpperCase()}
            </span>
            <span className="min-w-0">
              <span className="block truncate text-sm font-semibold text-foreground">{user.fullName}</span>
              <span className="block truncate text-xs text-muted-foreground">{user.email}</span>
            </span>
          </Link>
        </div>)}
    </aside>);
}
