import React from 'react';
import { Button } from '@/components/common/Button';
import { LucideMail, LucideMessageCircle, LucideRefreshCcw } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface Props {
    email: string;
    phone: string;
    onVerify: () => void;
    onBack: () => void;
}

const VerificationStep = ({ email, phone, onVerify, onBack }: Props) => {
    const [emailOtp, setEmailOtp] = React.useState(['', '', '', '', '', '']);
    const [whatsappOtp, setWhatsappOtp] = React.useState(['', '', '', '', '', '']);
    const [loading, setLoading] = React.useState(false);

    const handleOtpChange = (type: 'email' | 'whatsapp', index: number, value: string) => {
        if (value.length > 1) return;
        const setter = type === 'email' ? setEmailOtp : setWhatsappOtp;
        const current = type === 'email' ? emailOtp : whatsappOtp;

        const next = [...current];
        next[index] = value;
        setter(next);

        // Auto focus next
        if (value && index < 5) {
            const nextInput = document.getElementById(`${type}-otp-${index + 1}`);
            nextInput?.focus();
        }
    };

    const handleVerify = async () => {
        setLoading(true);
        // Simulation of verification
        await new Promise(r => setTimeout(r, 1500));
        setLoading(false);
        toast.success('Identity verified successfully!');
        onVerify();
    };

    return (
        <div className="space-y-10">
            {/* Email Verification */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 text-primary font-semibold">
                    <LucideMail className="w-5 h-5" />
                    <h3>Email Verification</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                    We've sent a 6-digit code to <span className="text-foreground font-medium">{email}</span>
                </p>
                <div className="flex gap-2">
                    {emailOtp.map((digit, i) => (
                        <input
                            key={i}
                            id={`email-otp-${i}`}
                            type="text"
                            maxLength={1}
                            value={digit}
                            onChange={(e) => handleOtpChange('email', i, e.target.value)}
                            className="w-full h-12 border rounded-lg text-center font-bold text-lg focus:ring-2 focus:ring-primary outline-none"
                        />
                    ))}
                </div>
                <button className="flex items-center gap-2 text-xs text-primary font-medium hover:underline">
                    <LucideRefreshCcw className="w-3 h-3" /> Resend Code
                </button>
            </div>

            {/* WhatsApp Verification */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 text-indigo-600 font-semibold">
                    <LucideMessageCircle className="w-5 h-5" />
                    <h3>WhatsApp Verification</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                    Code sent to <span className="text-foreground font-medium">{phone}</span>
                </p>
                <div className="flex gap-2">
                    {whatsappOtp.map((digit, i) => (
                        <input
                            key={i}
                            id={`whatsapp-otp-${i}`}
                            type="text"
                            maxLength={1}
                            value={digit}
                            onChange={(e) => handleOtpChange('whatsapp', i, e.target.value)}
                            className="w-full h-12 border rounded-lg text-center font-bold text-lg focus:ring-2 focus:ring-indigo-600 outline-none"
                        />
                    ))}
                </div>
                <button className="flex items-center gap-2 text-xs text-indigo-600 font-medium hover:underline">
                    <LucideRefreshCcw className="w-3 h-3" /> Resend Code
                </button>
            </div>

            <div className="flex flex-col gap-3 pt-4">
                <Button onClick={handleVerify} disabled={loading} className="w-full py-6 rounded-xl font-bold text-base shadow-lg shadow-primary/20">
                    {loading ? 'Verifying...' : 'Verify & Continue'}
                </Button>
                <Button variant="ghost" onClick={onBack} className="w-full">
                    Back to Information
                </Button>
            </div>
        </div>
    );
};

export default VerificationStep;
