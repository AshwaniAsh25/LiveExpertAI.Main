import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LucideBell,
    LucideCheck,
    LucideCheckCheck,
    LucideTrash2,
    LucideFilter,
    LucideCalendar,
    LucideMessageSquare,
    LucideDollarSign,
    LucideAlertCircle,
    LucideUserCheck,
    LucideX,
    LucideSettings
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

// Mock notifications data
const mockNotifications = [
    {
        id: '1',
        type: 'session',
        title: 'Session Reminder',
        message: 'Your session with Rahul Sharma starts in 15 minutes',
        time: '5 minutes ago',
        read: false,
        icon: 'calendar',
        actionUrl: '/student/bookings',
    },
    {
        id: '2',
        type: 'message',
        title: 'New Message',
        message: 'Priya Patel sent you a message',
        time: '1 hour ago',
        read: false,
        icon: 'message',
        actionUrl: '/student/messages',
    },
    {
        id: '3',
        type: 'payment',
        title: 'Payment Successful',
        message: 'You successfully purchased 1000 credits',
        time: '2 hours ago',
        read: true,
        icon: 'payment',
        actionUrl: '/student/credits',
    },
    {
        id: '4',
        type: 'session',
        title: 'Session Completed',
        message: 'Your session with Anjali Gupta has been completed. Please rate your experience.',
        time: '1 day ago',
        read: true,
        icon: 'calendar',
        actionUrl: '/student/bookings',
    },
    {
        id: '5',
        type: 'system',
        title: 'Profile Verification',
        message: 'Your profile has been verified successfully',
        time: '2 days ago',
        read: true,
        icon: 'verified',
        actionUrl: '/student/settings',
    },
];

const Notifications = () => {
    const navigate = useNavigate();
    const [notifications, setNotifications] = useState(mockNotifications);
    const [filter, setFilter] = useState<'all' | 'unread'>('all');

    const unreadCount = notifications.filter(n => !n.read).length;

    const filteredNotifications = filter === 'all'
        ? notifications
        : notifications.filter(n => !n.read);

    const markAsRead = (id: string) => {
        setNotifications(notifications.map(n =>
            n.id === id ? { ...n, read: true } : n
        ));
        toast.success('Marked as read');
    };

    const markAllAsRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
        toast.success('All notifications marked as read');
    };

    const deleteNotification = (id: string) => {
        setNotifications(notifications.filter(n => n.id !== id));
        toast.success('Notification deleted');
    };

    const clearAll = () => {
        if (window.confirm('Are you sure you want to clear all notifications?')) {
            setNotifications([]);
            toast.success('All notifications cleared');
        }
    };

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold flex items-center gap-3">
                        <LucideBell className="w-8 h-8 text-primary" />
                        Notifications
                        {unreadCount > 0 && (
                            <span className="text-sm font-bold bg-red-500 text-white px-3 py-1 rounded-full">
                                {unreadCount} new
                            </span>
                        )}
                    </h1>
                    <p className="text-muted-foreground mt-1 text-sm font-medium">
                        Stay updated with your latest activities
                    </p>
                </div>
                <div className="flex gap-3">
                    <Button
                        onClick={() => navigate('/student/settings')}
                        variant="outline"
                        className="rounded-2xl px-6 font-bold"
                    >
                        <LucideSettings className="w-4 h-4 mr-2" /> Preferences
                    </Button>
                </div>
            </div>

            {/* Actions Bar */}
            <div className="bg-card border rounded-[32px] p-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex gap-2">
                    <button
                        onClick={() => setFilter('all')}
                        className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${filter === 'all'
                                ? 'bg-primary text-white shadow-md'
                                : 'bg-muted text-muted-foreground hover:bg-muted/80'
                            }`}
                    >
                        All
                    </button>
                    <button
                        onClick={() => setFilter('unread')}
                        className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${filter === 'unread'
                                ? 'bg-primary text-white shadow-md'
                                : 'bg-muted text-muted-foreground hover:bg-muted/80'
                            }`}
                    >
                        Unread ({unreadCount})
                    </button>
                </div>

                <div className="flex gap-2">
                    {unreadCount > 0 && (
                        <Button
                            onClick={markAllAsRead}
                            variant="outline"
                            size="sm"
                            className="rounded-xl font-bold"
                        >
                            <LucideCheckCheck className="w-4 h-4 mr-2" /> Mark All Read
                        </Button>
                    )}
                    {notifications.length > 0 && (
                        <Button
                            onClick={clearAll}
                            variant="outline"
                            size="sm"
                            className="rounded-xl font-bold text-red-600 border-red-200 hover:bg-red-50"
                        >
                            <LucideTrash2 className="w-4 h-4 mr-2" /> Clear All
                        </Button>
                    )}
                </div>
            </div>

            {/* Notifications List */}
            <div className="space-y-3">
                <AnimatePresence>
                    {filteredNotifications.length > 0 ? (
                        filteredNotifications.map((notification) => (
                            <NotificationCard
                                key={notification.id}
                                notification={notification}
                                onMarkAsRead={markAsRead}
                                onDelete={deleteNotification}
                                onClick={() => navigate(notification.actionUrl)}
                            />
                        ))
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="py-20 text-center bg-card border rounded-[40px] border-dashed"
                        >
                            <LucideBell className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                            <h3 className="text-lg font-bold">No notifications</h3>
                            <p className="text-sm text-muted-foreground max-w-xs mx-auto mt-2">
                                {filter === 'unread'
                                    ? "You're all caught up! No unread notifications."
                                    : "You don't have any notifications yet."}
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

// Notification Card Component
const NotificationCard = ({
    notification,
    onMarkAsRead,
    onDelete,
    onClick
}: {
    notification: any;
    onMarkAsRead: (id: string) => void;
    onDelete: (id: string) => void;
    onClick: () => void;
}) => {
    const iconMap = {
        calendar: <LucideCalendar className="w-5 h-5" />,
        message: <LucideMessageSquare className="w-5 h-5" />,
        payment: <LucideDollarSign className="w-5 h-5" />,
        verified: <LucideUserCheck className="w-5 h-5" />,
        alert: <LucideAlertCircle className="w-5 h-5" />,
    };

    const colorMap = {
        calendar: 'bg-blue-100 text-blue-600',
        message: 'bg-purple-100 text-purple-600',
        payment: 'bg-green-100 text-green-600',
        verified: 'bg-green-100 text-green-600',
        alert: 'bg-orange-100 text-orange-600',
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className={`bg-card border rounded-[32px] p-6 hover:shadow-lg transition-all group cursor-pointer ${!notification.read ? 'border-primary/30 bg-primary/5' : ''
                }`}
            onClick={onClick}
        >
            <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${colorMap[notification.icon as keyof typeof colorMap]
                    }`}>
                    {iconMap[notification.icon as keyof typeof iconMap]}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4 mb-2">
                        <h4 className="font-bold text-lg">{notification.title}</h4>
                        {!notification.read && (
                            <span className="w-2 h-2 bg-primary rounded-full shrink-0 mt-2" />
                        )}
                    </div>
                    <p className="text-muted-foreground text-sm mb-3">{notification.message}</p>
                    <p className="text-xs text-muted-foreground font-medium">{notification.time}</p>
                </div>

                {/* Actions */}
                <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
                    {!notification.read && (
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                onMarkAsRead(notification.id);
                            }}
                            className="p-2 hover:bg-muted rounded-xl transition-colors"
                            title="Mark as read"
                        >
                            <LucideCheck className="w-4 h-4 text-green-600" />
                        </button>
                    )}
                    <button
                        onClick={(e) => {
                            e.stopPropagation();
                            onDelete(notification.id);
                        }}
                        className="p-2 hover:bg-red-50 rounded-xl transition-colors"
                        title="Delete"
                    >
                        <LucideX className="w-4 h-4 text-red-600" />
                    </button>
                </div>
            </div>
        </motion.div>
    );
};

export default Notifications;
