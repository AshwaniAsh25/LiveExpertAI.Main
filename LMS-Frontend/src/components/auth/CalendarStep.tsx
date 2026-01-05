import React from 'react';
import { Button } from '@/components/common/Button';
import { LucideCalendar, LucideCheckCircle2 } from 'lucide-react';

interface Props {
    onComplete: () => void;
}

const CalendarStep = ({ onComplete }: Props) => {
    const [connected, setConnected] = React.useState(false);

    const handleConnect = () => {
        // Simulation of OAuth flow
        setConnected(true);
    };

    return (
        <div className="text-center py-6">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
                <LucideCalendar className="w-10 h-10 text-primary" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Sync Your Calendar</h2>
            <p className="text-muted-foreground mb-10 max-w-sm mx-auto">
                Connect your calendar to automatically sync your live sessions and never miss a lesson.
            </p>

            {!connected ? (
                <div className="space-y-4 max-w-xs mx-auto">
                    <Button onClick={handleConnect} className="w-full flex items-center justify-center gap-3 py-6 rounded-xl border">
                        <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
                        Connect Google Calendar
                    </Button>
                    <Button variant="outline" className="w-full flex items-center justify-center gap-3 py-6 rounded-xl">
                        <img src="https://upload.wikimedia.org/wikipedia/commons/d/df/Microsoft_Office_Outlook_%282018%E2%80%93present%29.svg" className="w-5 h-5" alt="Outlook" />
                        Connect Outlook
                    </Button>
                    <button onClick={onComplete} className="text-sm text-muted-foreground hover:text-foreground transition-colors mt-4">
                        Skip for now
                    </button>
                </div>
            ) : (
                <div className="space-y-8 animate-in fade-in zoom-in duration-300">
                    <div className="flex items-center justify-center gap-3 p-4 bg-green-50 text-green-700 border border-green-100 rounded-2xl max-w-xs mx-auto">
                        <LucideCheckCircle2 className="w-5 h-5" />
                        <span className="font-semibold">Calendar Connected!</span>
                    </div>
                    <Button onClick={onComplete} className="w-full max-w-xs py-6 rounded-xl font-bold text-base shadow-lg shadow-primary/20">
                        Finalize Registration
                    </Button>
                </div>
            )}
        </div>
    );
};

export default CalendarStep;
