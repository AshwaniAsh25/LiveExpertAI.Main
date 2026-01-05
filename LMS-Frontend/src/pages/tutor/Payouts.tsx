import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    LucideWallet,
    LucideArrowUpRight,
    LucideArrowDownRight,
    LucideHistory,
    LucideSearch,
    LucideDownload,
    LucideCheckCircle2,
    LucideClock,
    LucideFilter
} from 'lucide-react';
import { Button } from '@/components/common/Button';

const mockPayouts = [
    { id: '1', amount: 4500, date: 'Dec 28, 2024', method: 'Bank Transfer (•••• 4567)', status: 'Completed', ref: 'PAY-12904' },
    { id: '2', amount: 3200, date: 'Dec 15, 2024', method: 'PayPal (amit@example.com)', status: 'Completed', ref: 'PAY-12856' },
    { id: '3', amount: 1200, date: 'Dec 10, 2024', method: 'Bank Transfer (•••• 4567)', status: 'Pending', ref: 'PAY-12844' },
];

const TutorPayouts = () => {
    const [filter, setFilter] = useState('All');

    return (
        <div className="space-y-8 max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Payouts & Earnings</h1>
                    <p className="text-muted-foreground mt-1 text-sm font-medium">Track your income and manage your payout methods.</p>
                </div>
                <Button className="rounded-2xl px-6 py-6 font-bold shadow-lg shadow-primary/20">
                    Request Payout
                </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-primary text-white p-8 rounded-[40px] shadow-xl shadow-primary/20 relative overflow-hidden">
                    <div className="relative z-10">
                        <p className="text-primary-foreground/80 text-sm font-bold uppercase tracking-widest mb-2">Available Balance</p>
                        <h2 className="text-4xl font-black mb-6">₹12,450.00</h2>
                        <div className="flex items-center gap-2 text-xs font-bold bg-white/20 w-fit px-3 py-1 rounded-full backdrop-blur-md">
                            <LucideArrowUpRight className="w-3 h-3" /> 14% from last month
                        </div>
                    </div>
                    <LucideWallet className="absolute -bottom-8 -right-8 w-40 h-40 text-white/10 rotate-12" />
                </div>

                <div className="bg-card border p-8 rounded-[40px] shadow-sm">
                    <p className="text-muted-foreground text-sm font-bold uppercase tracking-widest mb-2">Total Earned</p>
                    <h2 className="text-4xl font-black mb-6">₹1,45,000</h2>
                    <div className="flex items-center gap-2 text-xs font-bold text-green-600 bg-green-50 w-fit px-3 py-1 rounded-full">
                        <LucideCheckCircle2 className="w-3 h-3" /> Lifetime Earnings
                    </div>
                </div>

                <div className="bg-slate-900 text-white p-8 rounded-[40px] shadow-sm">
                    <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-2">Pending Clearances</p>
                    <h2 className="text-4xl font-black mb-6 text-orange-400">₹2,800</h2>
                    <div className="flex items-center gap-2 text-xs font-bold text-orange-400 bg-orange-400/10 w-fit px-3 py-1 rounded-full">
                        <LucideClock className="w-3 h-3" /> From recent 3 sessions
                    </div>
                </div>
            </div>

            {/* History Table Container */}
            <div className="bg-card border rounded-[40px] p-8 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                        <LucideHistory className="w-6 h-6 text-primary" /> Payout History
                    </h3>
                    <div className="flex flex-wrap gap-4">
                        <div className="relative">
                            <LucideSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Search by Ref#"
                                className="pl-10 pr-4 py-2 bg-muted/50 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 w-48"
                            />
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="rounded-xl font-bold"><LucideFilter className="w-4 h-4 mr-2" /> Filter</Button>
                            <Button variant="outline" size="sm" className="rounded-xl font-bold"><LucideDownload className="w-4 h-4 mr-2" /> Export</Button>
                        </div>
                    </div>
                </div>

                <div className="overflow-x-auto overflow-y-hidden">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b">
                                <th className="pb-4 text-[10px] font-black uppercase text-muted-foreground tracking-widest px-4">Payout Detail</th>
                                <th className="pb-4 text-[10px] font-black uppercase text-muted-foreground tracking-widest px-4 text-center">Reference</th>
                                <th className="pb-4 text-[10px] font-black uppercase text-muted-foreground tracking-widest px-4 text-center">Status</th>
                                <th className="pb-4 text-[10px] font-black uppercase text-muted-foreground tracking-widest px-4 text-right">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {mockPayouts.map((p) => (
                                <tr key={p.id} className="group hover:bg-muted/30 transition-colors">
                                    <td className="py-6 px-4">
                                        <p className="font-bold">{p.method}</p>
                                        <p className="text-xs text-muted-foreground mt-0.5">{p.date}</p>
                                    </td>
                                    <td className="py-6 px-4 text-center">
                                        <span className="text-xs font-mono bg-muted px-2 py-1 rounded-lg border group-hover:bg-white transition-colors">{p.ref}</span>
                                    </td>
                                    <td className="py-6 px-4 text-center">
                                        <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-3 py-1 rounded-full ${p.status === 'Completed' ? 'bg-green-50 text-green-600 border border-green-100' : 'bg-orange-50 text-orange-600 border border-orange-100'
                                            }`}>
                                            {p.status === 'Completed' ? <LucideCheckCircle2 className="w-3 h-3" /> : <LucideClock className="w-3 h-3" />}
                                            {p.status}
                                        </span>
                                    </td>
                                    <td className="py-6 px-4 text-right">
                                        <p className="font-black text-lg">₹{p.amount.toLocaleString()}</p>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {mockPayouts.length === 0 && (
                    <div className="py-20 text-center">
                        <p className="text-muted-foreground">No payout history found.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TutorPayouts;
