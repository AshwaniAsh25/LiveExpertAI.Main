import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LucideBookOpen,
    LucideCalendar,
    LucideClock,
    LucidePlus,
    LucideMoreVertical,
    LucideCheckCircle2,
    LucideInfo,
    LucideTrash2,
    LucideVideo,
    LucideUser
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { format } from 'date-fns';
import { toast } from 'react-hot-toast';

const TutorBookings = () => {
    const [activeTab, setActiveTab] = useState<'subjects' | 'schedule' | 'upcoming'>('upcoming');
    const [showAddSession, setShowAddSession] = useState(false);

    return (
        <div className="space-y-8 max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Sessions & Schedule</h1>
                    <p className="text-muted-foreground mt-1 text-sm font-medium">Manage your availability and student bookings.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="rounded-2xl px-6 py-6 font-bold bg-white">
                        Weekly Settings
                    </Button>
                    <Button onClick={() => setShowAddSession(true)} className="rounded-2xl px-6 py-6 font-bold shadow-lg shadow-primary/20">
                        <LucidePlus className="w-5 h-5 mr-2" /> Add Time Slot
                    </Button>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex p-1 bg-muted/50 rounded-2xl w-fit">
                {[
                    { id: 'upcoming', label: 'Bookings' },
                    { id: 'schedule', label: 'My Availability' },
                    { id: 'subjects', label: 'Subjects' }
                ].map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`px-8 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === tab.id ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                            }`}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                >
                    {activeTab === 'upcoming' && <UpcomingBookings />}
                    {activeTab === 'schedule' && <AvailabilityGrid />}
                    {activeTab === 'subjects' && <SubjectsManager />}
                </motion.div>
            </AnimatePresence>

            {/* Add Session Modal (Side panel style) */}
            <AnimatePresence>
                {showAddSession && (
                    <AddSessionPanel onClose={() => setShowAddSession(false)} />
                )}
            </AnimatePresence>
        </div>
    );
};

const UpcomingBookings = () => {
    const bookings = [
        { id: '1', student: 'Amit Kumar', avatar: '', subject: 'Mathematics', topic: 'Quadratic Equations', date: 'Jan 03', time: '10:00 AM', type: 'Full Session', status: 'Confirmed' },
        { id: '2', student: 'Neha Singh', avatar: '', subject: 'Physics', topic: 'Trial Introduction', date: 'Jan 03', time: '02:00 PM', type: 'Trial', status: 'Pending' },
    ];

    return (
        <div className="space-y-4">
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 flex items-start gap-3">
                <LucideInfo className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
                <p className="text-sm text-blue-800 leading-relaxed font-medium">
                    You have 2 sessions scheduled for today. Make sure to join the meeting 5 minutes early to test your setup.
                </p>
            </div>

            {bookings.map((booking) => (
                <div key={booking.id} className="bg-card border rounded-[32px] p-6 hover:shadow-lg transition-all flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4 w-full md:w-auto">
                        <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center">
                            <LucideUser className="w-6 h-6 text-muted-foreground" />
                        </div>
                        <div>
                            <h4 className="font-bold text-lg">{booking.student}</h4>
                            <p className="text-sm text-primary font-bold">{booking.subject} • <span className="text-muted-foreground">{booking.type}</span></p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-8 items-center flex-1">
                        <div className="space-y-1">
                            <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">Date & Time</p>
                            <p className="text-sm font-bold flex items-center gap-2"><LucideCalendar className="w-4 h-4 text-primary" /> {booking.date}, {booking.time}</p>
                        </div>
                        <div className="space-y-1">
                            <p className="text-[10px] text-muted-foreground font-black uppercase tracking-widest">Current Topic</p>
                            <p className="text-sm font-medium">{booking.topic}</p>
                        </div>
                    </div>

                    <div className="flex gap-3 w-full md:w-auto">
                        <Button className="rounded-xl flex-1 md:flex-none">
                            <LucideVideo className="w-4 h-4 mr-2" /> Start Session
                        </Button>
                        <Button variant="ghost" className="rounded-xl w-12 h-12 p-0 bg-muted/30">
                            <LucideMoreVertical className="w-5 h-5" />
                        </Button>
                    </div>
                </div>
            ))}
        </div>
    );
};

const AvailabilityGrid = () => {
    return (
        <div className="bg-card border rounded-[40px] p-8 shadow-sm">
            <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold">Time Slots Availability</h3>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="rounded-full">Daily</Button>
                    <Button variant="secondary" size="sm" className="rounded-full">Weekly</Button>
                    <Button variant="outline" size="sm" className="rounded-full">Monthly</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                    <div key={day} className="space-y-4">
                        <div className="text-center pb-2 border-b">
                            <p className="text-xs font-black uppercase text-muted-foreground tracking-widest">{day}</p>
                            <p className="font-bold text-sm">Jan 03</p>
                        </div>
                        <div className="space-y-2">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="p-3 bg-primary/5 border border-primary/20 rounded-xl text-[11px] font-bold text-primary group relative hover:bg-primary hover:text-white transition-all cursor-pointer">
                                    {10 + i}:00 AM
                                    <button className="absolute -top-1 -right-1 opacity-0 group-hover:opacity-100 bg-red-500 text-white rounded-full p-1 transition-opacity">
                                        <LucideTrash2 className="w-3 h-3" />
                                    </button>
                                </div>
                            ))}
                            <button className="w-full py-2 border-2 border-dashed border-muted rounded-xl text-muted-foreground hover:border-primary/50 hover:text-primary transition-all flex items-center justify-center">
                                <LucidePlus className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const SubjectsManager = () => {
    const [subjects, setSubjects] = useState(['Mathematics', 'Physics', 'Chemistry']);

    return (
        <div className="bg-card border rounded-[40px] p-8 shadow-sm">
            <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-bold">Subjects I Teach</h3>
                <Button variant="outline" className="rounded-xl border-primary text-primary font-bold">
                    Add Subject +
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {subjects.map((sub) => (
                    <div key={sub} className="p-6 bg-muted/20 border rounded-3xl flex items-center justify-between group hover:border-primary/30 transition-all">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-white border flex items-center justify-center text-primary shadow-sm">
                                <LucideBookOpen className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-boldtext-slate-800">{sub}</h4>
                                <p className="text-[10px] text-muted-foreground font-black uppercase">Expertise: High</p>
                            </div>
                        </div>
                        <button className="text-muted-foreground hover:text-destructive transition-colors">
                            <LucideTrash2 className="w-5 h-5" />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

const AddSessionPanel = ({ onClose }: { onClose: () => void }) => {
    return (
        <>
            <div
                className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40"
                onClick={onClose}
            />
            <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-background z-50 shadow-2xl p-10 overflow-y-auto"
            >
                <div className="flex items-center justify-between mb-10">
                    <h2 className="text-2xl font-bold">Add Time Slot</h2>
                    <button onClick={onClose} className="p-2 hover:bg-muted rounded-full">
                        <LucideXCircle className="w-6 h-6" />
                    </button>
                </div>

                <div className="space-y-8">
                    <div className="space-y-3">
                        <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Select Subject</label>
                        <select className="w-full bg-muted/30 border-none rounded-2xl px-4 py-4 font-bold outline-none focus:ring-2 focus:ring-primary/20">
                            <option>Mathematics</option>
                            <option>Physics</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-3">
                            <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Start Time</label>
                            <input type="time" className="w-full bg-muted/30 border-none rounded-2xl px-4 py-4 font-bold outline-none" />
                        </div>
                        <div className="space-y-3">
                            <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Duration</label>
                            <select className="w-full bg-muted/30 border-none rounded-2xl px-4 py-4 font-bold outline-none">
                                <option>60 Min</option>
                                <option>30 Min</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-3">
                        <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Date Range</label>
                        <input type="date" className="w-full bg-muted/30 border-none rounded-2xl px-4 py-4 font-bold outline-none" />
                    </div>

                    <div className="p-6 bg-orange-50 rounded-3xl border border-orange-100">
                        <h4 className="font-bold text-orange-800 mb-2 flex items-center gap-2">
                            <LucideInfo className="w-4 h-4" /> Recommendation
                        </h4>
                        <p className="text-xs text-orange-700 leading-relaxed font-medium">
                            Frequent sessions increase your discoverability score by 15%. Try to keep at least 4 slots open per week.
                        </p>
                    </div>

                    <Button onClick={() => { toast.success('Time slot added!'); onClose(); }} className="w-full py-8 rounded-3xl font-bold text-xl shadow-xl shadow-primary/20 mt-10">
                        Save and Update
                    </Button>
                </div>
            </motion.div>
        </>
    );
};

const LucideXCircle = (props: any) => (
    <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
    >
        <circle cx="12" cy="12" r="10" />
        <path d="m15 9-6 6" />
        <path d="m9 9 6 6" />
    </svg>
)

export default TutorBookings;
