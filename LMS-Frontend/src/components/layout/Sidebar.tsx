import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { cn } from '@/utils/helpers';
import {
    LucideLayoutDashboard,
    LucideCalendar,
    LucideBookOpen,
    LucideFileText,
    LucideHeart,
    LucideSettings,
    LucideLogOut,
    LucideMenu,
    LucideX,
    LucideMessageSquare,
    LucideUsers,
    LucideDollarSign,
    LucideShieldCheck,
    LucideWallet
} from 'lucide-react';
import { useAppDispatch } from '@/app/hooks';
import { logout } from '@/features/auth/authSlice';

interface NavItem {
    label: string;
    icon: React.ReactNode;
    path: string;
}

const studentItems: NavItem[] = [
    { label: 'Dashboard', icon: <LucideLayoutDashboard className="w-5 h-5" />, path: '/student/dashboard' },
    { label: 'Messages', icon: <LucideMessageSquare className="w-5 h-5" />, path: '/student/messages' },
    { label: 'Bookings', icon: <LucideCalendar className="w-5 h-5" />, path: '/student/bookings' },
    { label: 'My Courses', icon: <LucideBookOpen className="w-5 h-5" />, path: '/student/courses' },
    { label: 'Credits', icon: <LucideWallet className="w-5 h-5" />, path: '/student/credits' },
    { label: 'Invoices', icon: <LucideFileText className="w-5 h-5" />, path: '/student/invoices' },
    { label: 'Favourites', icon: <LucideHeart className="w-5 h-5" />, path: '/student/favourites' },
    { label: 'Settings', icon: <LucideSettings className="w-5 h-5" />, path: '/student/settings' },
];

const tutorItems: NavItem[] = [
    { label: 'Dashboard', icon: <LucideLayoutDashboard className="w-5 h-5" />, path: '/tutor/dashboard' },
    { label: 'Messages', icon: <LucideMessageSquare className="w-5 h-5" />, path: '/tutor/messages' },
    { label: 'Bookings', icon: <LucideCalendar className="w-5 h-5" />, path: '/tutor/bookings' },
    { label: 'Sessions', icon: <LucideBookOpen className="w-5 h-5" />, path: '/tutor/sessions' },
    { label: 'Earnings', icon: <LucideDollarSign className="w-5 h-5" />, path: '/tutor/payouts' },
    { label: 'Settings', icon: <LucideSettings className="w-5 h-5" />, path: '/tutor/settings' },
];

const adminItems: NavItem[] = [
    { label: 'Overview', icon: <LucideLayoutDashboard className="w-5 h-5" />, path: '/admin/dashboard' },
    { label: 'Users', icon: <LucideUsers className="w-5 h-5" />, path: '/admin/users' },
    { label: 'Bookings', icon: <LucideCalendar className="w-5 h-5" />, path: '/admin/bookings' },
    { label: 'Financials', icon: <LucideDollarSign className="w-5 h-5" />, path: '/admin/commission' },
    { label: 'Verification', icon: <LucideShieldCheck className="w-5 h-5" />, path: '/admin/verification' },
    { label: 'API Settings', icon: <LucideSettings className="w-5 h-5" />, path: '/admin/api-settings' },
    { label: 'Settings', icon: <LucideSettings className="w-5 h-5" />, path: '/admin/settings' },
];

interface Props {
    role: 'student' | 'tutor' | 'admin';
}

const Sidebar = ({ role }: Props) => {
    const location = useLocation();
    const dispatch = useAppDispatch();
    const [isOpen, setIsOpen] = React.useState(true);

    const items = role === 'student' ? studentItems : role === 'tutor' ? tutorItems : adminItems;

    const handleLogout = () => {
        dispatch(logout());
    };

    return (
        <>
            {/* Mobile Toggle */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden fixed bottom-6 right-6 z-50 p-4 bg-primary text-white rounded-full shadow-lg"
            >
                {isOpen ? <LucideX /> : <LucideMenu />}
            </button>

            <aside
                className={cn(
                    "fixed top-0 left-0 h-screen bg-card border-r transition-all duration-300 z-40 flex flex-col",
                    isOpen ? "w-64" : "w-0 -translate-x-full lg:w-20 lg:translate-x-0"
                )}
            >
                <div className="p-6 flex items-center gap-3">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shrink-0">
                        <span className="text-white font-bold">L</span>
                    </div>
                    {isOpen && <span className="font-bold text-lg">LiveExpert</span>}
                </div>

                <nav className="flex-1 px-4 mt-6 space-y-2 overflow-y-auto no-scrollbar">
                    {items.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={cn(
                                    "flex items-center gap-3 px-3 py-3 rounded-xl transition-all group",
                                    isActive
                                        ? "bg-primary text-white shadow-md shadow-primary/20"
                                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                                )}
                            >
                                <span className={cn("shrink-0", isActive ? "text-white" : "group-hover:text-primary")}>
                                    {item.icon}
                                </span>
                                {isOpen && <span className="text-sm font-medium">{item.label}</span>}
                            </Link>
                        );
                    })}
                </nav>

                <div className="p-4 border-t">
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-destructive hover:bg-destructive/10 transition-all font-medium"
                    >
                        <LucideLogOut className="w-5 h-5 shrink-0" />
                        {isOpen && <span className="text-sm">Logout</span>}
                    </button>
                </div>
            </aside>

            {/* Overlay for mobile */}
            {isOpen && (
                <div
                    className="lg:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-30"
                    onClick={() => setIsOpen(false)}
                />
            )}
        </>
    );
};

export default Sidebar;
