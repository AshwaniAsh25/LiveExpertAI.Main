import React, { createContext, useContext, useEffect, useState } from 'react';
import * as signalR from '@microsoft/signalr';

const SignalRContext = createContext<any>(null);

export const useSignalR = () => useContext(SignalRContext);

export interface Notification {
    id: string;
    createdAt: string;
    updatedAt: string;
    userId: string;
    notificationType: number;
    title: string;
    message: string;
    actionUrl?: string;
    isRead: boolean;
    readAt?: string;
    priority: number;
    iconUrl?: string;
    metadata?: string;
}

export const SignalRProvider = ({ children }: { children: React.ReactNode }) => {
    const [notificationConn, setNotificationConn] = useState<signalR.HubConnection | null>(null);
    const [sessionConn, setSessionConn] = useState<signalR.HubConnection | null>(null);
    const [notifications, setNotifications] = useState<Notification[]>([]);

    // Helper to get base URL (strip /api if present)
    const getBaseUrl = () => {
        const apiUrl = import.meta.env.VITE_API_URL || "http://localhost:5128/api";
        return apiUrl.replace(/\/api\/?$/, '');
    };

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) return;

        const baseUrl = getBaseUrl();

        // 1. Notification Hub Connection
        const newNotifyConn = new signalR.HubConnectionBuilder()
            .withUrl(`${baseUrl}/hubs/notifications`, {
                accessTokenFactory: () => token,
                skipNegotiation: true,
                transport: signalR.HttpTransportType.WebSockets
            })
            .withAutomaticReconnect()
            .configureLogging(signalR.LogLevel.Information)
            .build();

        // 2. Session Hub Connection
        const newSessionConn = new signalR.HubConnectionBuilder()
            .withUrl(`${baseUrl}/hubs/sessions`, {
                accessTokenFactory: () => token,
                skipNegotiation: true,
                transport: signalR.HttpTransportType.WebSockets
            })
            .withAutomaticReconnect()
            .configureLogging(signalR.LogLevel.Information)
            .build();

        setNotificationConn(newNotifyConn);
        setSessionConn(newSessionConn);

        // Start Connections
        const startConnection = async (conn: signalR.HubConnection, name: string) => {
            try {
                await conn.start();
                console.log(`SignalR: ${name} Connected`);
            } catch (err) {
                console.error(`SignalR: ${name} Connection Error:`, err);
            }
        };

        startConnection(newNotifyConn, "Notifications");
        startConnection(newSessionConn, "Sessions");

        // Cleanup
        return () => {
            newNotifyConn.stop();
            newSessionConn.stop();
        };
    }, []);

    // Listeners
    useEffect(() => {
        if (notificationConn) {
            notificationConn.on("ReceiveNotification", (notification: Notification) => {
                console.log("New Notification:", notification);
                setNotifications(prev => [notification, ...prev]);
            });
        }
    }, [notificationConn]);

    return (
        <SignalRContext.Provider value={{ notificationConn, sessionConn, notifications }}>
            {children}
        </SignalRContext.Provider>
    );
};
