import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LuChevronDown, LuCalendar, LuTrendingUp, LuTrendingDown, LuArrowUpRight } from "react-icons/lu";

export default function AdminInsights() {
    const navigate = useNavigate();

    // --- STATES ---
    const [revenueFilter, setRevenueFilter] = useState("This Month");
    const [sessionFilter, setSessionFilter] = useState("This Month");

    // --- MOCK DATA GENERATOR ---
    const getRevenueData = (period) => {
        const data = {
            "Last 7 Days": { earnings: 1250, payouts: 800, commission: 450, pending: 120 },
            "This Month": { earnings: 5400, payouts: 3200, commission: 2200, pending: 850 },
            "Last Month": { earnings: 12800, payouts: 7500, commission: 5300, pending: 0 },
            "This Year": { earnings: 154000, payouts: 98000, commission: 56000, pending: 1500 },
        };
        return data[period] || data["This Month"];
    };

    const getSessionData = (period) => {
        const data = {
            "Last 7 Days": { booked: 12, completed: 8, rescheduled: 2 },
            "This Month": { booked: 48, completed: 42, rescheduled: 6 },
            "Last Month": { booked: 120, completed: 115, rescheduled: 12 },
            "This Year": { booked: 1250, completed: 1180, rescheduled: 70 },
        };
        return data[period] || data["This Month"];
    };

    const revenueStats = getRevenueData(revenueFilter);
    const sessionStats = getSessionData(sessionFilter);

    const metrics = [
        { label: "Platform Earnings", value: `₹${revenueStats.earnings.toLocaleString()}`, color: "bg-[#eff2ff]", iconColor: "bg-[#dbe4ff]", icon: "☁️", textColor: "text-[#7c3aed]" },
        { label: "Tutor Payouts", value: `₹${revenueStats.payouts.toLocaleString()}`, color: "bg-[#ebfef0]", iconColor: "bg-[#d1fadf]", icon: "📚", textColor: "text-[#059669]" },
        { label: "Platform Commission", value: `₹${revenueStats.commission.toLocaleString()}`, color: "bg-[#fff6ef]", iconColor: "bg-[#ffedd5]", icon: "%", textColor: "text-[#ea580c]" },
        { label: "Pending Payouts", value: `₹${revenueStats.pending.toLocaleString()}`, color: "bg-[#eff9ff]", iconColor: "bg-[#e0f2fe]", icon: "💧", textColor: "text-[#0284c7]" },
    ];

    const sessionCards = [
        { count: sessionStats.booked, label: "Total Sessions Booked", color: "bg-[#ebfef0]" },
        { count: sessionStats.completed, label: "Completed Sessions", color: "bg-[#ebfef0]" },
        { count: sessionStats.rescheduled, label: "Rescheduled Sessions", color: "bg-[#ebfef0]" },
    ];

    const filterOptions = ["Last 7 Days", "This Month", "Last Month", "This Year"];

    return (
        <div className="space-y-12 animate-in fade-in duration-500 pb-10">

            {/* Revenue & Payment Metrics */}
            <section>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                    <div>
                        <h2 className="text-xl font-bold text-gray-800">Revenue & Payment Metrics</h2>
                        <p className="text-gray-400 text-xs mt-1">Track and manage your income effortlessly a perfect.</p>
                    </div>

                    <div className="relative group">
                        <div className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2.5 rounded-2xl text-[11px] text-gray-600 shadow-sm hover:border-emerald-500 transition-all cursor-pointer">
                            <LuCalendar className="text-emerald-500" />
                            <span>Filter by:</span>
                            <span className="font-bold text-gray-800">{revenueFilter}</span>
                            <LuChevronDown size={14} className="group-hover:rotate-180 transition-transform" />
                        </div>

                        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 rounded-2xl shadow-xl z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all p-2">
                            {filterOptions.map(opt => (
                                <button
                                    key={opt}
                                    onClick={() => setRevenueFilter(opt)}
                                    className={`w-full text-left px-4 py-2.5 rounded-xl text-[11px] font-medium transition-colors ${revenueFilter === opt ? "bg-[#2e524a] text-white" : "text-gray-600 hover:bg-gray-50"}`}
                                >
                                    {opt}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {metrics.map((m, i) => (
                        <div key={i} className={`${m.color} rounded-[32px] p-8 flex flex-col justify-between h-48 border border-white hover:scale-[1.02] transition-transform cursor-pointer shadow-sm`}>
                            <div className={`${m.iconColor} w-10 h-10 rounded-2xl flex items-center justify-center text-lg shadow-sm shadow-black/5`}>
                                {m.icon}
                            </div>
                            <div>
                                <div className="flex items-end justify-between">
                                    <p className={`text-2xl font-bold ${m.textColor}`}>{m.value}</p>
                               </div>
                                <p className="text-gray-500 text-sm font-medium mt-1">{m.label}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Session Engagement */}
            <section>
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                    <div>
                        <h2 className="text-xl font-bold text-gray-800">Session Engagement</h2>
                        <p className="text-gray-400 text-xs mt-1">Track and manage your income effortlessly a perfect.</p>
                    </div>

                    <div className="relative group">
                        <div className="flex items-center gap-2 bg-white border border-gray-200 px-4 py-2.5 rounded-2xl text-[11px] text-gray-600 shadow-sm hover:border-emerald-500 transition-all cursor-pointer">
                            <LuCalendar className="text-emerald-500" />
                            <span>Filter by:</span>
                            <span className="font-bold text-gray-800">{sessionFilter}</span>
                            <LuChevronDown size={14} className="group-hover:rotate-180 transition-transform" />
                        </div>

                        <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 rounded-2xl shadow-xl z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all p-2">
                            {filterOptions.map(opt => (
                                <button
                                    key={opt}
                                    onClick={() => setSessionFilter(opt)}
                                    className={`w-full text-left px-4 py-2.5 rounded-xl text-[11px] font-medium transition-colors ${sessionFilter === opt ? "bg-[#2e524a] text-white" : "text-gray-600 hover:bg-gray-50"}`}
                                >
                                    {opt}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {sessionCards.map((card, i) => (
                        <div key={i} className="bg-white border border-gray-100 rounded-[32px] p-8 shadow-sm flex items-start justify-between hover:border-emerald-200 transition-colors cursor-pointer">
                            <div>
                                <p className="text-3xl font-bold text-gray-800">{card.count}</p>
                                <p className="text-gray-400 text-xs font-semibold mt-1 uppercase tracking-wider">{card.label}</p>
                            </div>
                            <div className={`${card.color} w-12 h-12 rounded-2xl flex items-center justify-center text-emerald-600`}>
                                <LuCalendar size={24} />
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* User Metrics & Activity */}
            <section>
                <h2 className="text-2xl font-bold text-gray-800">User Metrics & Activity</h2>
                <p className="text-gray-400 text-xs mt-1 mb-8">Track and manage your income effortlessly a perfect.</p>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Left Side: Users Count */}
                    <div className="bg-gray-50/50 rounded-[40px] p-10 flex flex-col justify-between border border-gray-100 shadow-sm">
                        <div className="flex justify-between items-start mb-12">
                            <div>
                                <p className="text-gray-400 text-[18px] font-medium mb-2">Total Users</p>
                                <p className="text-5xl font-bold text-gray-800">83</p>
                            </div>
                            <div className="flex -space-x-4">
                                {[1, 2, 3].map(i => (
                                    <div key={i} className="w-16 h-16 rounded-full bg-gray-200 border-4 border-white overflow-hidden shadow-sm">
                                        <img src={`https://i.pravatar.cc/100?img=${i + 15}`} alt="user" className="w-full h-full object-cover" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-6">
                            {/* Tutors Card */}
                            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 relative group transition-all duration-300">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <span className="text-gray-500 text-lg font-medium">Tutors</span>
                                        <p className="text-3xl font-bold text-gray-800 mt-1">42</p>
                                    </div>
                                    <button
                                        onClick={() => navigate("/admin/users/list?role=tutor")}
                                        className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-50 hover:text-gray-800 transition-all hover:scale-110"
                                    >
                                        <LuArrowUpRight size={24} />
                                    </button>
                                </div>
                                <div className="flex gap-2 mt-6 p-2 bg-gray-50/50 rounded-2xl">
                                    {[1, 2, 3, 4, 5, 6].map(i => (
                                        <div key={i} className={`w-10 h-10 rounded-full border-2 border-white shadow-sm overflow-hidden ${i > 3 ? 'bg-gray-200 animate-pulse' : ''}`}>
                                            {i <= 3 ? (
                                                <img src={`https://i.pravatar.cc/100?img=${i + 25}`} alt="tutor" className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-[10px] text-gray-400">100x1...</div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Students Card */}
                            <div className="bg-white p-8 rounded-[32px] shadow-sm border border-gray-100 relative group transition-all duration-300">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <span className="text-gray-500 text-lg font-medium">Students</span>
                                        <p className="text-3xl font-bold text-gray-800 mt-1">41</p>
                                    </div>
                                    <button
                                        onClick={() => navigate("/admin/users/list?role=student")}
                                        className="w-12 h-12 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-50 hover:text-gray-800 transition-all hover:scale-110"
                                    >
                                        <LuArrowUpRight size={24} />
                                    </button>
                                </div>
                                <div className="flex gap-2 mt-6 p-2 bg-gray-50/50 rounded-2xl">
                                    {[1, 2, 3, 4, 5, 6].map(i => (
                                        <div key={i} className={`w-10 h-10 rounded-full border-2 border-white shadow-sm overflow-hidden ${i > 2 ? 'bg-gray-200 animate-pulse' : ''}`}>
                                            {i <= 2 ? (
                                                <img src={`https://i.pravatar.cc/100?img=${i + 35}`} alt="student" className="w-full h-full object-cover" />
                                            ) : (
                                                <div className="w-full h-full flex items-center justify-center text-[10px] text-gray-400">100x1...</div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Monthly comparison */}
                    <div className="bg-gray-50 rounded-[40px] p-10 border border-gray-100 flex flex-col shadow-sm">
                        <h3 className="text-2xl font-bold text-gray-800 mb-10">Monthly User Comparison</h3>

                        <div className="flex gap-16 mb-12">
                            <div>
                                <p className="text-gray-400 text-sm font-medium mb-2">This month</p>
                                <p className="text-2xl font-bold text-gray-800 flex items-center">
                                    41 Users
                                    <span className="text-pink-500 text-sm font-bold ml-2 flex items-center">
                                        -2% <LuTrendingDown size={14} className="ml-1" />
                                    </span>
                                </p>
                            </div>
                            <div>
                                <p className="text-gray-400 text-sm font-medium mb-2">Last month</p>
                                <p className="text-2xl font-bold text-gray-800">42 Users</p>
                            </div>
                        </div>

                        {/* Chart Placeholder */}
                        <div className="flex-1 min-h-[250px] relative group mt-auto">
                            <div className="absolute inset-0 flex items-end justify-between px-4 pb-2">
                                {[40, 70, 45, 90, 65, 80, 50, 60, 40, 85].map((h, i) => (
                                    <div
                                        key={i}
                                        className="w-8 bg-emerald-100 rounded-t-xl transition-all duration-500 group-hover:bg-emerald-500 group-hover:shadow-lg group-hover:shadow-emerald-200"
                                        style={{ height: `${h}%` }}
                                    ></div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
