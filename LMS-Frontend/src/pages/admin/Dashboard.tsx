import React from 'react';
import { motion } from 'framer-motion';
import {
    LucideUsers,
    LucideTrendingUp,
    LucideCalendar,
    LucideDollarSign,
    LucideArrowUpRight,
    LucideArrowDownRight,
    LucideClock
} from 'lucide-react';
import { Button } from '@/components/common/Button';

import { api } from '@/utils/api';
import { toast } from 'react-hot-toast';

const AdminDashboard = () => {
    const [statsData, setStatsData] = React.useState<any>(null);
    const [isLoading, setIsLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const res = await api.get('/admin/dashboard');
                if (res.data.success) {
                    setStatsData(res.data.data);
                }
            } catch (err) {
                console.error("Failed to fetch admin dashboard:", err);
                toast.error("Could not load dashboard data");
            } finally {
                setIsLoading(false);
            }
        };
        fetchDashboard();
    }, []);

    const dashboardStats = [
        { label: 'Total Users', value: statsData?.totalUsers || '0', change: statsData?.totalUsers > 0 ? `+${statsData.recentUsers?.length || 0}` : '0', positive: true, icon: <LucideUsers className="w-6 h-6" />, color: 'bg-blue-500' },
        { label: 'Total Sessions', value: statsData?.totalSessions || '0', change: statsData?.upcomingSessions || '0', positive: true, icon: <LucideCalendar className="w-6 h-6" />, color: 'bg-orange-500' },
        { label: 'Revenue', value: `₹${statsData?.totalRevenue?.toLocaleString() || '0'}`, change: 'Total', positive: true, icon: <LucideDollarSign className="w-6 h-6" />, color: 'bg-emerald-500' },
        { label: 'Pending Verif.', value: statsData?.pendingTutorVerifications || '0', change: 'Require action', positive: false, icon: <LucideClock className="w-6 h-6" />, color: 'bg-purple-500' },
    ];

    const activities = [
        ...(statsData?.recentUsers?.map((u: any) => ({
            id: `u-${u.userId}`,
            user: u.username,
            action: `New ${u.role} registered`,
            time: new Date(u.createdAt).toLocaleDateString(),
            avatar: `https://ui-avatars.com/api/?name=${u.username}&background=random`
        })) || []),
        ...(statsData?.recentSessions?.map((s: any) => ({
            id: `s-${s.sessionId}`,
            user: s.tutorName,
            action: `Session booked: ${s.title}`,
            time: new Date(s.scheduledAt).toLocaleDateString(),
            avatar: `https://ui-avatars.com/api/?name=${s.tutorName}&background=random`
        })) || []),
    ].sort((a: any, b: any) => b.id.localeCompare(a.id)).slice(0, 5);
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold mb-2">Platform Overview</h1>
                <p className="text-muted-foreground">Monitor and manage your educational ecosystem.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {dashboardStats.map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-card border rounded-3xl p-6 shadow-sm hover:shadow-md transition-shadow"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <div className={`${stat.color} text-white p-3 rounded-2xl shadow-lg shadow-${stat.color.split('-')[1]}-500/20`}>
                                {stat.icon}
                            </div>
                            <div className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full ${stat.positive ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                                }`}>
                                {stat.positive ? <LucideArrowUpRight className="w-3 h-3" /> : <LucideArrowDownRight className="w-3 h-3" />}
                                {stat.change}
                            </div>
                        </div>
                        <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                        <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Activity */}
                <div className="lg:col-span-2 bg-card border rounded-3xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-xl font-bold">Recent Registrations</h3>
                        <Button variant="ghost" size="sm" className="font-bold text-primary">View All</Button>
                    </div>
                    <div className="space-y-4">
                        {[1, 2, 3, 4, 5].map((item) => (
                            <div key={item} className="flex items-center justify-between p-4 bg-muted/20 rounded-2xl border border-transparent hover:border-border transition-all">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-slate-200"></div>
                                    <div>
                                        <p className="text-sm font-bold">Candidate User {item}</p>
                                        <p className="text-xs text-muted-foreground">Applied as Tutor • 2 hours ago</p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <Button size="sm" variant="outline" className="rounded-xl h-8 text-xs">Review</Button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* System Health */}
                <div className="bg-card border rounded-3xl p-6 shadow-sm">
                    <h3 className="text-xl font-bold mb-6">System Status</h3>
                    <div className="space-y-6">
                        <StatusItem label="API Services" status="Active" color="bg-green-500" />
                        <StatusItem label="Database Cluster" status="Optimal" color="bg-green-500" />
                        <StatusItem label="SignalR Hub" status="Active" color="bg-green-500" />
                        <StatusItem label="Storage (S3)" status="92% Full" color="bg-orange-500" />
                    </div>

                    <div className="mt-10 p-4 bg-blue-50 border border-blue-100 rounded-2xl">
                        <p className="text-xs font-bold text-blue-700 mb-1 flex items-center gap-2">
                            <LucideTrendingUp className="w-4 h-4" /> Platform Growth
                        </p>
                        <p className="text-[10px] text-blue-600 leading-relaxed">
                            Platform usage is up 14% this week. Consider scaling the websocket hub to handle more concurrent sessions.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

const StatusItem = ({ label, status, color }: { label: string, status: string, color: string }) => (
    <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">{label}</span>
        <div className="flex items-center gap-2">
            <span className="text-xs font-bold">{status}</span>
            <div className={`w-2 h-2 rounded-full ${color}`}></div>
        </div>
    </div>
);

export default AdminDashboard;
