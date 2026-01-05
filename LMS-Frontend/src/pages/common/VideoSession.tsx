import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { LucideSettings } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { toast } from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../utils/api';

const VideoSession = () => {
    const { sessionId } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const [meetingUrl, setMeetingUrl] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const joinSession = async () => {
            if (!user) {
                navigate('/login', { state: { from: `/video-session/${sessionId}` } });
                return;
            }

            try {
                // Verify session access and get meeting link from backend
                const res = await api.get(`/Sessions/${sessionId}/meeting-link`);
                if (res.data?.data) {
                    const { meetingLink } = res.data.data;
                    const displayName = user.fullName || user.username || "Guest";

                    // Jitsi Config Params
                    // #userInfo.displayName="Name"
                    // &config.prejoinPageEnabled=false 
                    // &interfaceConfig.SHOW_JITSI_WATERMARK=false

                    const url = `${meetingLink}#userInfo.displayName="${displayName}"&config.prejoinPageEnabled=false`;
                    setMeetingUrl(url);
                    toast.success('Joined session successfully');
                } else {
                    throw new Error("Could not retrieve meeting link. Access denied or session not found.");
                }
            } catch (err: any) {
                console.error("Failed to join video room", err);
                const msg = err.response?.data?.message || err.message || "Unable to join the video room.";
                setError(msg);
                toast.error(msg);
            } finally {
                setLoading(false);
            }
        };

        if (sessionId) {
            joinSession();
        }
    }, [sessionId, user, navigate]);

    const handleBack = () => {
        navigate(-1);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-screen bg-slate-950 text-white">
                <div className="animate-pulse">Loading Video Session...</div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center h-screen bg-slate-950 text-white gap-4">
                <div className="text-red-500 text-lg">{error}</div>
                <Button onClick={handleBack} variant="secondary">Go Back</Button>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 bg-slate-950 flex flex-col z-[100] text-white overflow-hidden">
            {/* Top Header */}
            <header className="p-4 flex items-center justify-between bg-slate-900/50 backdrop-blur-md border-b border-white/10 shrink-0">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center font-bold">L</div>
                    <div>
                        <h1 className="text-sm font-bold opacity-90">LiveExpert Virtual Classroom</h1>
                        <p className="text-[10px] text-slate-400 font-medium">Session ID: {sessionId}</p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <Button onClick={() => navigate('/student/dashboard')} variant="ghost" size="sm" className="bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-xl">
                        Leave Class
                    </Button>
                    <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white rounded-xl">
                        <LucideSettings className="w-5 h-5" />
                    </Button>
                </div>
            </header>

            {/* Main Content Area - Jitsi Iframe */}
            <main className="flex-1 relative flex overflow-hidden bg-black">
                {meetingUrl && (
                    <iframe
                        src={meetingUrl}
                        className="w-full h-full border-0"
                        allow="camera; microphone; fullscreen; display-capture; autoplay"
                        title="Jitsi Video Room"
                    />
                )}
            </main>
        </div>
    );
};

export default VideoSession;
