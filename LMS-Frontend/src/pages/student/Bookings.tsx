import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LucideCalendar,
    LucideClock,
    LucideVideo,
    LucideMoreVertical,
    LucideCheckCircle2,
    LucideXCircle,
    LucideExternalLink,
    LucideUser
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useNavigate } from 'react-router-dom';

import { api } from '@/utils/api';

const StudentBookings = () => {
    const [bookings, setBookings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                // Determine user role or just assume student for this page
                // Or use /sessions/my-bookings
                const res = await api.get('/sessions/my-bookings');
                // Backend might return list directly or inside items
                const data = res.data?.data?.items || res.data?.data || [];

                const mapped = data.map((b: any) => ({
                    id: b.sessionId, // Booking DTO might have SessionId
                    bookingId: b.id,
                    tutorName: b.tutorName || 'Tutor',
                    tutorAvatar: b.tutorImage || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
                    subject: b.subjectName || 'General',
                    topic: b.sessionTitle || 'Session',
                    date: new Date(b.scheduledAt).toLocaleDateString(),
                    time: new Date(b.scheduledAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                    status: b.status === 2 ? 'Completed' : 'Upcoming', // Enum mapping needed?
                    // Assuming Status 2 is Completed. Check Enum later if needed.
                    type: 'Full Session',
                    meetingUrl: b.meetingLink
                }));
                setBookings(mapped);
            } catch (err) {
                console.error("Failed to fetch bookings", err);
            } finally {
                setLoading(false);
            }
        };
        fetchBookings();
    }, []);

    const filteredBookings = bookings.filter(b =>
        activeTab === 'upcoming' ? b.status !== 'Completed' : b.status === 'Completed'
    );

    return (
        <div className="space-y-8 max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">My Sessions</h1>
                    <p className="text-muted-foreground mt-1 text-sm font-medium">Manage your upcoming and past expert consultations.</p>
                </div>
                <Button onClick={() => navigate('/find-tutor')} className="rounded-2xl px-6 py-6 font-bold shadow-lg shadow-primary/20">
                    Book New Session
                </Button>
            </div>

            {/* Tabs */}
            <div className="flex p-1 bg-muted/50 rounded-2xl w-fit">
                <button
                    onClick={() => setActiveTab('upcoming')}
                    className={`px-8 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'upcoming' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                        }`}
                >
                    Upcoming
                </button>
                <button
                    onClick={() => setActiveTab('past')}
                    className={`px-8 py-2.5 rounded-xl text-sm font-bold transition-all ${activeTab === 'past' ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                        }`}
                >
                    Past Sessions
                </button>
            </div>

            <div className="grid gap-6">
                <AnimatePresence mode="wait">
                    {filteredBookings.length > 0 ? (
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="space-y-4"
                        >
                            {filteredBookings.map((booking) => (
                                <BookingCard key={booking.id} booking={booking} />
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="empty"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="py-20 text-center bg-card border rounded-[40px] border-dashed"
                        >
                            <LucideCalendar className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
                            <h3 className="text-lg font-bold">No {activeTab} sessions found</h3>
                            <p className="text-sm text-muted-foreground max-w-xs mx-auto mt-2">
                                You don't have any {activeTab} bookings at the moment.
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

const BookingCard = ({ booking }: { booking: any }) => {
    const navigate = useNavigate();
    const isPast = booking.status === 'Completed';

    return (
        <div className="bg-card border rounded-[32px] p-6 md:p-8 hover:shadow-xl transition-all group overflow-hidden relative">
            <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                {/* Tutor Info */}
                <div className="flex items-center gap-4 shrink-0">
                    <div className="relative">
                        <img src={booking.tutorAvatar} className="w-16 h-16 md:w-20 md:h-20 rounded-2xl object-cover" alt={booking.tutorName} />
                        {booking.status === 'Upcoming' && (
                            <div className="absolute -top-2 -right-2 w-5 h-5 bg-green-500 rounded-full border-4 border-white" />
                        )}
                    </div>
                    <div>
                        <h3 className="font-bold text-lg md:text-xl">{booking.tutorName}</h3>
                        <p className="text-sm font-bold text-primary">{booking.subject}</p>
                        <p className="text-xs text-muted-foreground mt-1">{booking.type}</p>
                    </div>
                </div>

                {/* Divider */}
                <div className="hidden md:block w-px h-12 bg-border/50 mx-4" />

                {/* Time & Topic */}
                <div className="flex-1 space-y-3">
                    <div className="flex flex-wrap gap-4">
                        <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                            <LucideCalendar className="w-4 h-4 text-muted-foreground" /> {booking.date}
                        </div>
                        <div className="flex items-center gap-2 text-sm font-bold text-slate-700">
                            <LucideClock className="w-4 h-4 text-muted-foreground" /> {booking.time}
                        </div>
                    </div>
                    <div className="p-3 bg-muted/30 rounded-xl inline-block border border-transparent group-hover:border-border transition-all">
                        <p className="text-xs text-muted-foreground mb-1 font-bold uppercase tracking-wider">Topic</p>
                        <p className="text-sm font-medium">{booking.topic}</p>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex flex-wrap gap-3 w-full md:w-auto items-center">
                    {booking.meetingUrl && !isPast ? (
                        <Button
                            onClick={() => navigate(`/video-session/${booking.id}`)}
                            className="rounded-xl px-6 py-5 font-bold flex-1 md:flex-none"
                        >
                            <LucideVideo className="w-4 h-4 mr-2" /> Join Meeting
                        </Button>
                    ) : isPast ? (
                        <Button variant="outline" className="rounded-xl px-6 py-5 font-bold flex-1 md:flex-none">
                            <LucideExternalLink className="w-4 h-4 mr-2" /> View Recording
                        </Button>
                    ) : (
                        <Button variant="secondary" className="rounded-xl px-6 py-5 font-bold flex-1 md:flex-none cursor-not-allowed">
                            Join link later
                        </Button>
                    )}

                    <div className="flex gap-2">
                        {!isPast && (
                            <Button variant="ghost" size="sm" className="rounded-xl w-12 h-12 p-0 bg-muted/50 hover:bg-orange-50 hover:text-orange-600">
                                <LucideClock className="w-5 h-5" />
                            </Button>
                        )}
                        <Button variant="ghost" size="sm" className={`rounded-xl w-12 h-12 p-0 bg-muted/50 ${!isPast ? 'hover:bg-red-50 hover:text-red-600' : ''}`}>
                            <LucideMoreVertical className="w-5 h-5" />
                        </Button>
                    </div>
                </div>
            </div>

            {/* Completion Badge */}
            {isPast && (
                <div className="absolute top-4 right-4 flex items-center gap-1.5 text-[10px] font-black uppercase text-green-600 bg-green-50 px-3 py-1.5 rounded-full border border-green-100">
                    <LucideCheckCircle2 className="w-3 h-3" /> Completed
                </div>
            )}
        </div>
    );
};

export default StudentBookings;
