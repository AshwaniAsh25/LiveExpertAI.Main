import React, { useState, useEffect } from 'react';
import { LucideCalendar, LucideFilter, LucideCheck, LucideX } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { toast } from 'react-hot-toast';

interface Booking {
    id: string;
    student: string;
    tutor: string;
    subject: string;
    date: string;
    time: string;
    status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
    credits: number;
}

// Initial state should be empty, to be fetched from API
const AdminBookings = () => {
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchBookings = async () => {
            try {
                // TODO: const response = await api.get('/admin/bookings');
                // setBookings(response.data);
                setBookings([]); // Placeholder
            } catch (error) {
                toast.error('Failed to fetch bookings');
            } finally {
                setIsLoading(false);
            }
        };
        fetchBookings();
    }, []);
    const [filter, setFilter] = useState<'all' | 'pending' | 'confirmed' | 'completed' | 'cancelled'>('all');

    const filteredBookings = bookings.filter(b => filter === 'all' || b.status === filter);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pending': return 'bg-yellow-100 text-yellow-700';
            case 'confirmed': return 'bg-blue-100 text-blue-700';
            case 'completed': return 'bg-green-100 text-green-700';
            case 'cancelled': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold">Bookings Management</h1>
                <p className="text-muted-foreground text-sm mt-1">
                    Manage all platform bookings
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-3xl p-6">
                    <p className="text-sm opacity-90 mb-2">Total Bookings</p>
                    <p className="text-4xl font-bold">{bookings.length}</p>
                </div>
                <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white rounded-3xl p-6">
                    <p className="text-sm opacity-90 mb-2">Pending</p>
                    <p className="text-4xl font-bold">{bookings.filter(b => b.status === 'pending').length}</p>
                </div>
                <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-3xl p-6">
                    <p className="text-sm opacity-90 mb-2">Confirmed</p>
                    <p className="text-4xl font-bold">{bookings.filter(b => b.status === 'confirmed').length}</p>
                </div>
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-3xl p-6">
                    <p className="text-sm opacity-90 mb-2">Completed</p>
                    <p className="text-4xl font-bold">{bookings.filter(b => b.status === 'completed').length}</p>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-card border rounded-[32px] p-6">
                <div className="flex items-center gap-4">
                    <LucideFilter className="w-5 h-5 text-muted-foreground" />
                    <div className="flex gap-2">
                        {(['all', 'pending', 'confirmed', 'completed', 'cancelled'] as const).map((f) => (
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

            {/* Bookings Table */}
            <div className="bg-card border rounded-[32px] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-muted/50">
                            <tr>
                                <th className="px-6 py-4 text-left text-sm font-bold">ID</th>
                                <th className="px-6 py-4 text-left text-sm font-bold">Student</th>
                                <th className="px-6 py-4 text-left text-sm font-bold">Tutor</th>
                                <th className="px-6 py-4 text-left text-sm font-bold">Subject</th>
                                <th className="px-6 py-4 text-left text-sm font-bold">Date & Time</th>
                                <th className="px-6 py-4 text-left text-sm font-bold">Status</th>
                                <th className="px-6 py-4 text-left text-sm font-bold">Credits</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {filteredBookings.map((booking) => (
                                <tr key={booking.id} className="hover:bg-muted/30 transition-colors">
                                    <td className="px-6 py-4 font-bold">{booking.id}</td>
                                    <td className="px-6 py-4">{booking.student}</td>
                                    <td className="px-6 py-4">{booking.tutor}</td>
                                    <td className="px-6 py-4">{booking.subject}</td>
                                    <td className="px-6 py-4">
                                        <div>
                                            <p className="text-sm">{new Date(booking.date).toLocaleDateString()}</p>
                                            <p className="text-xs text-muted-foreground">{booking.time}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(booking.status)}`}>
                                            {booking.status.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 font-bold text-primary">{booking.credits}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminBookings;
