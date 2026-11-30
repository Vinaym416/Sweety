import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { CalendarDays, ChevronDown, LogOut } from 'lucide-react';
import Logo from '@/components/common/Logo';
import DateSelector from '@/components/readings/DateSelector';
import { useSelectedDate } from '@/context/SelectedDateContext';
import { formatShortDate } from '@/utils/date';
import { NAV_ITEMS } from './navItems';
const tabBase = 'group relative flex flex-1 flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2.5 text-[10px] font-semibold transition-all duration-300 active:scale-90';
export function MobileTopBar() {
    const [dateOpen, setDateOpen] = useState(false);
    const { selectedDate, setSelectedDate } = useSelectedDate();
    return (<header className="sticky top-3 z-40 mx-3 mt-3 lg:hidden">
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-border/70 bg-card/80 p-2 pl-3 shadow-xl shadow-primary/10 backdrop-blur-xl">
        <Logo subtitle={false}/>
        <button type="button" aria-expanded={dateOpen} aria-controls="mobile-date-island" onClick={() => setDateOpen((open) => !open)} className="flex min-w-0 items-center gap-2 rounded-full bg-foreground px-3 py-2.5 text-xs font-semibold text-background shadow-md transition-all duration-300 active:scale-95">
          <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75"/>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary"/>
          </span>
          <CalendarDays className="h-3.5 w-3.5 shrink-0" aria-hidden="true"/>
          <span className="max-w-24 truncate">{formatShortDate(selectedDate)}</span>
          <ChevronDown className={`h-3.5 w-3.5 shrink-0 transition-transform duration-300 ${dateOpen ? 'rotate-180' : ''}`} aria-hidden="true"/>
        </button>
      </div>

      {dateOpen && (<div id="mobile-date-island" className="mt-2 origin-top rounded-2xl border border-border/70 bg-card/90 p-4 shadow-xl shadow-primary/10 backdrop-blur-xl animate-in fade-in slide-in-from-top-2 zoom-in-95 duration-200">
          <div className="mb-3">
            <p className="text-sm font-semibold text-foreground">Viewing date</p>
            <p className="mt-0.5 text-xs text-muted-foreground">Updates your dashboard and reports.</p>
          </div>
          <DateSelector id="mobile-selected-date" value={selectedDate} onChange={setSelectedDate}/>
        </div>)}
    </header>);
}
export function MobileTabBar({ onLogout }) {
    return (<nav aria-label="Main" className="fixed inset-x-3 bottom-3 z-40 mx-auto flex max-w-sm rounded-[1.75rem] border border-border/70 bg-card/80 p-1.5 shadow-2xl shadow-primary/15 backdrop-blur-xl lg:hidden">
      {NAV_ITEMS.map(({ to, label, icon: Icon }) => (<Link key={to} to={to} className={`${tabBase} text-muted-foreground hover:bg-muted/70 hover:text-foreground`} activeProps={{ className: `${tabBase} bg-primary-soft text-primary shadow-inner` }}>
          <Icon className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true"/>
          {label}
        </Link>))}
      <button type="button" onClick={onLogout} aria-label="Logout" className={`${tabBase} text-muted-foreground hover:bg-destructive/10 hover:text-destructive`}>
        <LogOut className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-0.5" aria-hidden="true"/>
        Logout
      </button>
    </nav>);
}
