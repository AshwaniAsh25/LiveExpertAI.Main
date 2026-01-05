import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    LucideCalendar,
    LucideClock,
    LucideUsers,
    LucideVideo,
    LucideX,
    LucideCheck,
    LucideEdit,
    LucideTrash2,
    LucidePlay,
    LucideFilter
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

interface Session {
    id: string;
    title: string;
    subject: string;
    type: 'one-on-one' | 'group';
    date: string;
    time: string;
    duration: number;
    status: 'upcoming' | 'ongoing' | 'completed' | 'cancelled';
    students: number;
    maxStudents?: number;
    credits: number;
}

// Initial state should be empty, to be fetched from API
const TutorSessions = () => {
    const navigate = useNavigate();
    const [sessions, setSessions] = useState<Session[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchSessions = async () => {
            try {
                // TODO: const response = await api.get('/tutor/sessions');
                // setSessions(response.data);
                setSessions([]); // Placeholder
            } catch (error) {
                toast.error('Failed to fetch sessions');
            } finally {
                setIsLoading(false);
            }
        };
        fetchSessions();
    }, []);
    const [filter, setFilter] = useState<'all' | 'upcoming' | 'completed' | 'cancelled'>('all');
    const [selectedSession, setSelectedSession] = useState<Session | null>(null);

    const filteredSessions = sessions.filter(session => {
        if (filter === 'all') return true;
        return session.status === filter;
    });

    const handleStartSession = (sessionId: string) => {
        navigate(`/video-session/${sessionId}`);
    };

    const handleCancelSession = (sessionId: string) => {
        if (confirm('Are you sure you want to cancel this session?')) {
            setSessions(sessions.map(s =>
                s.id === sessionId ? { ...s, status: 'cancelled' as const } : s
            ));
            toast.success('Session cancelled successfully');
        }
    };

    const handleDeleteSession = (sessionId: string) => {
        if (confirm('Are you sure you want to delete this session?')) {
            setSessions(sessions.filter(s => s.id !== sessionId));
            toast.success('Session deleted successfully');
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'upcoming': return 'bg-blue-100 text-blue-700';
            case 'ongoing': return 'bg-green-100 text-green-700';
            case 'completed': return 'bg-gray-100 text-gray-700';
            case 'cancelled': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const upcomingCount = sessions.filter(s => s.status === 'upcoming').length;
    const completedCount = sessions.filter(s => s.status === 'completed').length;
    const totalEarnings = sessions
        .filter(s => s.status === 'completed')
        .reduce((sum, s) => sum + (s.credits * s.students), 0);

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">My Sessions</h1>
                    <p className="text-muted-foreground text-sm mt-1">
                        Manage your scheduled sessions
                    </p>
                </div>
                <Button
                    onClick={() => navigate('/tutor/sessions/create')}
                    className="rounded-2xl px-6 font-bold shadow-lg shadow-primary/20"
                >
                    <LucideCalendar className="w-5 h-5 mr-2" /> Create Session
                </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-3xl p-6">
                    <p className="text-sm opacity-90 mb-2">Upcoming Sessions</p>
                    <p className="text-4xl font-bold">{upcomingCount}</p>
                </div>
                <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-3xl p-6">
                    <p className="text-sm opacity-90 mb-2">Completed</p>
                    <p className="text-4xl font-bold">{completedCount}</p>
                </div>
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-3xl p-6">
                    <p className="text-sm opacity-90 mb-2">Total Students</p>
                    <p className="text-4xl font-bold">
                        {sessions.reduce((sum, s) => sum + s.students, 0)}
                    </p>
                </div>
                <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-3xl p-6">
                    <p className="text-sm opacity-90 mb-2">Total Earnings</p>
                    <p className="text-4xl font-bold">{totalEarnings}</p>
                    <p className="text-xs opacity-75">credits</p>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-card border rounded-[32px] p-6">
                <div className="flex items-center gap-4">
                    <LucideFilter className="w-5 h-5 text-muted-foreground" />
                    <div className="flex gap-2">
                        {(['all', 'upcoming', 'completed', 'cancelled'] as const).map((f) => (
                            <button
                                key={f}
                                onClick={() => setFilter(f)}
                                className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${filter === f
                                    ? 'bg-primary text-white shadow-md'
                                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                                    }`}
                            >
                                {f.charAt(0).toUpperCase() + f.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Sessions List */}
            <div className="space-y-4">
                {filteredSessions.map((session) => (
                    <SessionCard
                        key={session.id}
                        session={session}
                        onStart={() => handleStartSession(session.id)}
                        onCancel={() => handleCancelSession(session.id)}
                        onDelete={() => handleDeleteSession(session.id)}
                        onView={() => setSelectedSession(session)}
                        getStatusColor={getStatusColor}
                    />
                ))}

                {filteredSessions.length === 0 && (
                    <div className="bg-card border rounded-[32px] p-20 text-center">
                        <LucideCalendar className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                        <h3 className="text-lg font-bold mb-2">No sessions found</h3>
                        <p className="text-sm text-muted-foreground max-w-sm mx-auto mb-6">
                            {filter === 'all'
                                ? "You haven't created any sessions yet."
                                : `No ${filter} sessions to show.`}
                        </p>
                        <Button onClick={() => navigate('/tutor/sessions/create')} className="rounded-2xl">
                            Create Your First Session
                        </Button>
                    </div>
                )}
            </div>

            {/* Session Details Modal */}
            {selectedSession && (
                <SessionDetailsModal
                    session={selectedSession}
                    onClose={() => setSelectedSession(null)}
                    getStatusColor={getStatusColor}
                />
            )}
        </div>
    );
};

// Session Card Component
const SessionCard = ({ session, onStart, onCancel, onDelete, onView, getStatusColor }: any) => {
    const isUpcoming = session.status === 'upcoming';
    const isCompleted = session.status === 'completed';

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card border rounded-[32px] p-6 hover:shadow-lg transition-all"
        >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                        <span className="text-sm font-bold text-muted-foreground">#{session.id}</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(session.status)}`}>
                            {session.status.toUpperCase()}
                        </span>
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-primary/10 text-primary">
                            {session.type === 'one-on-one' ? '1-on-1' : 'Group'}
                        </span>
                    </div>

                    <h3 className="font-bold text-lg mb-2">{session.title}</h3>

                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                            <LucideCalendar className="w-4 h-4" />
                            {new Date(session.date).toLocaleDateString()}
                        </span>
                        <span className="flex items-center gap-1">
                            <LucideClock className="w-4 h-4" />
                            {session.time} ({session.duration} min)
                        </span>
                        <span className="flex items-center gap-1">
                            <LucideUsers className="w-4 h-4" />
                            {session.students}{session.maxStudents ? `/${session.maxStudents}` : ''} students
                        </span>
                        <span className="font-bold text-primary">
                            {session.credits} credits/student
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    {isUpcoming && (
                        <>
                            <Button
                                onClick={onStart}
                                className="rounded-2xl"
                            >
                                <LucidePlay className="w-4 h-4 mr-2" /> Start
                            </Button>
                            <button
                                onClick={onCancel}
                                className="p-3 hover:bg-red-50 rounded-xl transition-colors"
                                title="Cancel"
                            >
                                <LucideX className="w-5 h-5 text-red-600" />
                            </button>
                        </>
                    )}
                    {isCompleted && (
                        <button
                            onClick={onView}
                            className="p-3 hover:bg-blue-50 rounded-xl transition-colors"
                            title="View Details"
                        >
                            <LucideEdit className="w-5 h-5 text-blue-600" />
                        </button>
                    )}
                    <button
                        onClick={onDelete}
                        className="p-3 hover:bg-red-50 rounded-xl transition-colors"
                        title="Delete"
                    >
                        <LucideTrash2 className="w-5 h-5 text-red-600" />
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

// Session Details Modal
const SessionDetailsModal = ({ session, onClose, getStatusColor }: any) => {
    return (
        <>
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" onClick={onClose} />
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="fixed inset-0 flex items-center justify-center z-50 p-6"
            >
                <div className="bg-white rounded-[40px] p-10 max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-y-auto">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-2xl font-bold mb-2">{session.title}</h2>
                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(session.status)}`}>
                                {session.status.toUpperCase()}
                            </span>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-muted rounded-full">
                            <LucideX className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-muted/30 rounded-3xl p-6">
                            <h3 className="font-bold mb-4">Session Details</h3>
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <p className="text-muted-foreground mb-1">Subject</p>
                                    <p className="font-bold">{session.subject}</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground mb-1">Type</p>
                                    <p className="font-bold">{session.type === 'one-on-one' ? '1-on-1' : 'Group'}</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground mb-1">Date</p>
                                    <p className="font-bold">{new Date(session.date).toLocaleDateString()}</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground mb-1">Time</p>
                                    <p className="font-bold">{session.time}</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground mb-1">Duration</p>
                                    <p className="font-bold">{session.duration} minutes</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground mb-1">Students</p>
                                    <p className="font-bold">
                                        {session.students}{session.maxStudents ? `/${session.maxStudents}` : ''}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground mb-1">Credits/Student</p>
                                    <p className="font-bold text-primary">{session.credits}</p>
                                </div>
                                <div>
                                    <p className="text-muted-foreground mb-1">Total Earnings</p>
                                    <p className="font-bold text-primary">{session.credits * session.students}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </>
    );
};

export default TutorSessions;
