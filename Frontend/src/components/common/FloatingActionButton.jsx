import { Link } from '@tanstack/react-router';
import { Plus } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
export default function FloatingActionButton() {
  const { user } = useAuth();
  if (user?.role === 'doctor') return null;
    return (<Link to="/dashboard" search={{ add: true }} aria-label="Add reading" className="group fixed bottom-24 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-2xl bg-linear-to-br from-primary to-secondary text-primary-foreground shadow-xl shadow-primary/30 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/40 active:scale-90 lg:hidden">
      <span className="absolute inset-0 -z-10 rounded-2xl bg-primary/25 blur-md transition-all duration-300 group-hover:scale-110" aria-hidden="true"/>
      <Plus className="h-6 w-6 transition-transform duration-300 group-hover:rotate-90" aria-hidden="true"/>
    </Link>);
}
