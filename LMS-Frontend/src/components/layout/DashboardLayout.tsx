import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import NotificationDropdown from '@/components/common/NotificationDropdown';
import { useAppSelector } from '@/app/hooks';
import { LucideSearch, LucideUser } from 'lucide-react';

const DashboardLayout = ({ role }: { role: 'student' | 'tutor' | 'admin' }) => {
    const { user } = useAppSelector((state) => state.auth);

    return (
        <div className="flex min-h-screen bg-muted/30">
            <Sidebar role={role} />

            <main className="flex-1 lg:ml-64 transition-all duration-300">
                {/* Top Navbar */}
                <header className="sticky top-0 z-20 bg-background/80 backdrop-blur-md border-b px-6 py-4 flex items-center justify-between">
                    <div className="relative w-96 hidden md:block">
                        <LucideSearch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search sessions, tutors or docs..."
                            className="w-full bg-muted/50 border-none rounded-full pl-10 pr-4 py-2 text-sm focus:ring-1 focus:ring-primary outline-none"
                        />
                    </div>

                    <div className="flex items-center gap-4 ml-auto">
                        <NotificationDropdown />
                        <div className="h-8 w-px bg-border mx-2" />
                        <div className="flex items-center gap-3 pr-2">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-bold leading-none">{user?.fullName || user?.name || 'User'}</p>
                                <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold mt-1">{role}</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-primary/10 border flex items-center justify-center overflow-hidden">
                                {user?.avatar ? (
                                    <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
                                ) : (
                                    <LucideUser className="w-6 h-6 text-primary" />
                                )}
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <div className="p-6 md:p-10">
                    <Outlet />
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
