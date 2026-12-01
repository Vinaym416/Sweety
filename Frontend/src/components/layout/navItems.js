import { BarChart3, LayoutDashboard, User, Users } from 'lucide-react';
export const NAV_ITEMS = [
    { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/reports', label: 'Reports', icon: BarChart3 },
    { to: '/profile', label: 'Profile', icon: User },
];
export function getNavItems(role) {
    if (role === 'doctor') {
        return [
            { to: '/doctor', label: 'Patients', icon: Users },
            { to: '/profile', label: 'Profile', icon: User },
        ];
    }
    return NAV_ITEMS;
}
