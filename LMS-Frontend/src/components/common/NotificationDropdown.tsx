import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LucideBell,
    LucideCalendar,
    LucideMessageSquare,
    LucideDollarSign,
    LucideUserCheck,
    LucideAlertCircle,
    LucideCheck,
    LucideX,
    LucideArrowRight
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { api } from '@/utils/api';
import { useSignalR } from '@/context/SignalRContext';

// Mock notifications - in real app, this would come from Redux/API
const mockNotifications = [
    {
        id: '1',
        type: 'session',
        title: 'Session Reminder',
        message: 'Session with Rahul Sharma starts in 15 min',
        time: '5m ago',
        read: false,
        icon: 'calendar',
        actionUrl: '/student/bookings',
    },
    {
        id: '2',
        type: 'message',
        title: 'New Message',
        message: 'Priya Patel sent you a message',
        time: '1h ago',
        read: false,
        icon: 'message',
        actionUrl: '/student/messages',
    },
    {
        id: '3',
        type: 'payment',
        title: 'Payment Successful',
        message: 'Purchased 1000 credits',
        time: '2h ago',
        read: true,
        icon: 'payment',
        actionUrl: '/student/credits',
    },
];

const NotificationDropdown = () => {
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false);
    const { notifications: realtimeNotifications } = useSignalR() || { notifications: [] };
    const [dbNotifications, setDbNotifications] = useState<any[]>([]);

    useEffect(() => {
        if (isOpen) {
            // Fetch notifications when dropdown opens
            fetchNotifications();
        }
    }, [isOpen]);

    const fetchNotifications = async () => {
        try {
            const res = await api.get('/notifications?page=1&pageSize=10');
            setDbNotifications(res.data?.data?.items || []);
        } catch (err) {
            console.error("Failed to fetch notifications", err);
        }
    };

    // Combine Realtime + DB (Deduplicate by ID if needed, real-time usually newer)
    const allNotifications = [...realtimeNotifications, ...dbNotifications].reduce((acc: any[], current) => {
        const x = acc.find(item => item.id === current.id);
        if (!x) {
            return acc.concat([current]);
        } else {
            return acc;
        }
    }, []).sort((a: any, b: any) => new Date(b.createdAt || b.time).getTime() - new Date(a.createdAt || a.time).getTime());

    const notifications = allNotifications.length > 0 ? allNotifications : mockNotifications; // Fallback to mock if empty for demo ? Or just empty.

    const unreadCount = notifications.filter((n: any) => !n.isRead && !n.read).length;

    const markAsRead = async (id: string) => {
        try {
            await api.put(`/notifications/${id}/read`);
            setDbNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
        } catch (error) {
            console.error("Failed to mark read", error);
        }
    };

    const deleteNotification = async (id: string) => {
        try {
            await api.delete(`/notifications/${id}`);
            setDbNotifications(prev => prev.filter(n => n.id !== id));
            toast.success('Notification removed');
        } catch (error) {
            console.error("Failed to delete", error);
        }
    };

    const handleNotificationClick = (notification: any) => {
        markAsRead(notification.id);
        navigate(notification.actionUrl || '/'); // Backend might not send actionUrl, need mapping
        setIsOpen(false);
    };

    const iconMap = {
        calendar: <LucideCalendar className="w-4 h-4" />,
        message: <LucideMessageSquare className="w-4 h-4" />,
        payment: <LucideDollarSign className="w-4 h-4" />,
        verified: <LucideUserCheck className="w-4 h-4" />,
        alert: <LucideAlertCircle className="w-4 h-4" />,
    };

    const colorMap = {
        calendar: 'bg-blue-100 text-blue-600',
        message: 'bg-purple-100 text-purple-600',
        payment: 'bg-green-100 text-green-600',
        verified: 'bg-green-100 text-green-600',
        alert: 'bg-orange-100 text-orange-600',
    };

    return (
        <div className="relative">
            {/* Bell Icon Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-2 hover:bg-muted rounded-xl transition-colors"
            >
                <LucideBell className="w-6 h-6 text-muted-foreground hover:text-foreground transition-colors" />
                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center animate-pulse">
                        {unreadCount}
                    </span>
                )}
            </button>

            {/* Dropdown */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <div
                            className="fixed inset-0 z-30"
                            onClick={() => setIsOpen(false)}
                        />

                        {/* Dropdown Panel */}
                        <motion.div
                            initial={{ opacity: 0, y: -10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.95 }}
                            transition={{ duration: 0.15 }}
                            className="absolute right-0 top-full mt-2 w-96 bg-white rounded-[32px] shadow-2xl border z-40 overflow-hidden"
                        >
                            {/* Header */}
                            <div className="p-6 border-b bg-gradient-to-r from-primary/5 to-purple-50">
                                <div className="flex items-center justify-between mb-2">
                                    <h3 className="text-lg font-bold">Notifications</h3>
                                    {unreadCount > 0 && (
                                        <span className="text-xs font-bold bg-red-500 text-white px-2 py-1 rounded-full">
                                            {unreadCount} new
                                        </span>
                                    )}
                                </div>
                                <p className="text-xs text-muted-foreground">Stay updated with your activities</p>
                            </div>

                            {/* Notifications List */}
                            <div className="max-h-[400px] overflow-y-auto">
                                {notifications.length > 0 ? (
                                    <div className="divide-y">
                                        {notifications.slice(0, 5).map((notification) => (
                                            <div
                                                key={notification.id}
                                                onClick={() => handleNotificationClick(notification)}
                                                className={`p-4 hover:bg-muted/30 transition-colors cursor-pointer group ${(!notification.read && !notification.isRead) ? 'bg-primary/5' : ''
                                                    }`}
                                            >
                                                <div className="flex items-start gap-3">
                                                    {/* Icon */}
                                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${colorMap[notification.icon as keyof typeof colorMap]
                                                        }`}>
                                                        {iconMap[notification.icon as keyof typeof iconMap]}
                                                    </div>

                                                    {/* Content */}
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-start justify-between gap-2 mb-1">
                                                            <p className="font-bold text-sm">{notification.title}</p>
                                                            {(!notification.read && !notification.isRead) && (
                                                                <span className="w-2 h-2 bg-primary rounded-full shrink-0 mt-1" />
                                                            )}
                                                        </div>
                                                        <p className="text-xs text-muted-foreground line-clamp-2 mb-1">
                                                            {notification.message}
                                                        </p>
                                                        <p className="text-[10px] text-muted-foreground font-medium">
                                                            {notification.time}
                                                        </p>
                                                    </div>

                                                    {/* Actions */}
                                                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                                                        {(!notification.read && !notification.isRead) && (
                                                            <button
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    markAsRead(notification.id);
                                                                }}
                                                                className="p-1 hover:bg-green-50 rounded-lg transition-colors"
                                                                title="Mark as read"
                                                            >
                                                                <LucideCheck className="w-3 h-3 text-green-600" />
                                                            </button>
                                                        )}
                                                        <button
                                                            onClick={(e) => {
                                                                e.stopPropagation();
                                                                deleteNotification(notification.id);
                                                            }}
                                                            className="p-1 hover:bg-red-50 rounded-lg transition-colors"
                                                            title="Delete"
                                                        >
                                                            <LucideX className="w-3 h-3 text-red-600" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="py-12 text-center">
                                        <LucideBell className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                                        <p className="text-sm font-medium text-muted-foreground">No notifications</p>
                                        <p className="text-xs text-muted-foreground mt-1">You're all caught up!</p>
                                    </div>
                                )}
                            </div>

                            {/* Footer */}
                            {notifications.length > 0 && (
                                <div className="p-4 border-t bg-muted/20">
                                    <button
                                        onClick={() => {
                                            navigate('/notifications');
                                            setIsOpen(false);
                                        }}
                                        className="w-full flex items-center justify-center gap-2 text-sm font-bold text-primary hover:text-primary/80 transition-colors"
                                    >
                                        View All Notifications
                                        <LucideArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default NotificationDropdown;
