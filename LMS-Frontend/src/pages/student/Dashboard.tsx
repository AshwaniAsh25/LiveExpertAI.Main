import React from 'react';
import { motion } from 'framer-motion';
import { LucideVideo, LucideCalendar, LucideClock, LucideArrowRight, LucideWallet, LucideUser } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useAppSelector } from '@/app/hooks';

const StudentDashboard = () => {
    const { user } = useAppSelector(state => state.auth);

    return (
        <div className="space-y-10">
            {/* Welcome Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold">Welcome back, {user?.fullName?.split(' ')[0] || user?.name || 'Student'}! 👋</h1>
                    <p className="text-muted-foreground mt-1">Here's what's happening with your learning today.</p>
                </div>
                <div className="flex gap-4">
                    <Button className="rounded-xl flex items-center gap-2">
                        <LucideVideo className="w-4 h-4" />
                        Join Next Session
                    </Button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                    title="Total Sessions"
                    value="0"
                    sub="Started today"
                    icon={<LucideVideo className="w-5 h-5 text-blue-600" />}
                />
                <StatCard
                    title="Hours Learned"
                    value="0h"
                    sub="No study yet"
                    icon={<LucideClock className="w-5 h-5 text-purple-600" />}
                />
                <StatCard
                    title="Credits Left"
                    value="0"
                    sub="Wallet empty"
                    icon={<LucideWallet className="w-5 h-5 text-green-600" />}
                />
                <StatCard
                    title="Avg Rating"
                    value="-"
                    sub="No reviews yet"
                    icon={<LucideCalendar className="w-5 h-5 text-orange-600" />}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Upcoming Sessions */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold">Upcoming Sessions</h2>
                        <Button variant="ghost" size="sm" className="text-primary font-bold">View for week</Button>
                    </div>

                    <div className="space-y-4">
                        <div className="bg-card border rounded-2xl p-10 text-center text-muted-foreground italic">
                            No upcoming sessions scheduled.
                        </div>
                    </div>
                </div>

                {/* Quick Actions / Activity */}
                <div className="space-y-6">
                    <h2 className="text-xl font-bold">Quick Actions</h2>
                    <div className="bg-card border rounded-2xl p-6 space-y-4 shadow-sm">
                        <QuickActionButton label="Book a Trial" icon={<LucideCalendar />} color="bg-blue-50 text-blue-600" />
                        <QuickActionButton label="Top Up Credits" icon={<LucideWallet />} color="bg-green-50 text-green-600" />
                        <QuickActionButton label="Browse Tutors" icon={<LucideArrowRight />} color="bg-primary/10 text-primary" />
                    </div>
                </div>
            </div>
        </div>
    );
};

const StatCard = ({ title, value, sub, icon, trend }: { title: string, value: string, sub: string, icon: React.ReactNode, trend?: string }) => (
    <div className="bg-card border rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between mb-4">
            <div className="p-3 rounded-xl bg-muted/50">
                {icon}
            </div>
            {trend && <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded-full">{trend}</span>}
        </div>
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <p className="text-2xl font-bold mt-1">{value}</p>
        <p className="text-xs text-muted-foreground mt-2">{sub}</p>
    </div>
);

const QuickActionButton = ({ label, icon, color }: { label: string, icon: React.ReactNode, color: string }) => (
    <button className="w-full flex items-center gap-4 p-3 rounded-xl hover:bg-muted transition-all text-left">
        <div className={`p-2 rounded-lg ${color}`}>
            {React.cloneElement(icon as React.ReactElement<any>, { className: 'w-5 h-5' })}
        </div>
        <span className="text-sm font-bold">{label}</span>
    </button>
);

export default StudentDashboard;
