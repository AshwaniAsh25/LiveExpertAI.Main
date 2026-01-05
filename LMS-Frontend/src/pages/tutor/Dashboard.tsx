import React from 'react';
import { motion } from 'framer-motion';
import {
    LucideVideo,
    LucideCalendar,
    LucideUsers,
    LucideTrendingUp,
    LucideClock,
    LucideDollarSign,
    LucideChevronRight
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useAppSelector } from '@/app/hooks';
import { useNavigate } from 'react-router-dom';

const TutorDashboard = () => {
    const { user } = useAppSelector(state => state.auth);
    const navigate = useNavigate();

    return (
        <div className="space-y-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-bold">Tutor Console</h1>
                    <p className="text-muted-foreground mt-1">Manage your sessions and earnings.</p>
                </div>
                <div className="flex gap-4">
                    <Button variant="outline" className="rounded-xl">Manage Availability</Button>
                    <Button
                        onClick={() => navigate('/video-session/default-classroom')}
                        className="rounded-xl flex items-center gap-2"
                    >
                        <LucideVideo className="w-4 h-4" />
                        Go to Virtual Classroom
                    </Button>
                </div>
            </div>

            {/* Tutor Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <TutorStatCard
                    title="Total Earnings"
                    value="₹45,200"
                    sub="Last 30 days"
                    icon={<LucideDollarSign className="w-5 h-5 text-green-600" />}
                    trend="+12%"
                />
                <TutorStatCard
                    title="Active Students"
                    value="18"
                    sub="Consistent learners"
                    icon={<LucideUsers className="w-5 h-5 text-blue-600" />}
                />
                <TutorStatCard
                    title="Sessions Completed"
                    value="124"
                    sub="All time"
                    icon={<LucideVideo className="w-5 h-5 text-purple-600" />}
                />
                <TutorStatCard
                    title="Avg Rating"
                    value="4.95"
                    sub="From 85 reviews"
                    icon={<LucideTrendingUp className="w-5 h-5 text-orange-600" />}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Upcoming Sessions */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold">Upcoming Sessions</h2>
                        <Button variant="ghost" size="sm" className="text-primary font-bold">Full Calendar</Button>
                    </div>

                    <div className="bg-card border rounded-3xl overflow-hidden divide-y">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className="p-6 flex items-center gap-6 hover:bg-muted/30 transition-all group">
                                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                                    S{i}
                                </div>
                                <div className="flex-1">
                                    <h4 className="font-bold">Introduction to React Hook Form</h4>
                                    <p className="text-sm text-muted-foreground">Student: Aman Gupta • 1 Hour Session</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold">Today</p>
                                    <p className="text-sm text-muted-foreground">06:00 PM</p>
                                </div>
                                <LucideChevronRight className="w-5 h-5 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                            </div>
                        ))}
                    </div>
                </div>

                {/* Potential Earnings / Quick stats */}
                <div className="space-y-6">
                    <h2 className="text-xl font-bold">Pending Payouts</h2>
                    <div className="bg-indigo-600 rounded-3xl p-8 text-white space-y-6 shadow-xl shadow-indigo-200">
                        <div>
                            <p className="text-indigo-100 text-sm">Next Payout Date</p>
                            <h3 className="text-2xl font-bold mt-1">25 Oct, 2026</h3>
                        </div>
                        <div className="pt-6 border-t border-indigo-500/50">
                            <p className="text-indigo-100 text-sm">Estimated Amount</p>
                            <h3 className="text-3xl font-black mt-1">₹8,450.00</h3>
                        </div>
                        <Button className="w-full bg-white text-indigo-600 hover:bg-indigo-50 py-6 rounded-2xl font-bold">
                            View Earnings Details
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
};

const TutorStatCard = ({ title, value, sub, icon, trend }: { title: string, value: string, sub: string, icon: React.ReactNode, trend?: string }) => (
    <div className="bg-card border rounded-2xl p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
            <div className="p-2 rounded-lg bg-muted">
                {icon}
            </div>
            {trend && <span className="text-xs font-bold text-green-600">{trend}</span>}
        </div>
        <h3 className="text-sm font-medium text-muted-foreground">{title}</h3>
        <p className="text-2xl font-bold mt-1">{value}</p>
        <p className="text-xs text-muted-foreground mt-1">{sub}</p>
    </div>
);

export default TutorDashboard;
