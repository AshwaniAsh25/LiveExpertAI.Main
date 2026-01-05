import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import BasicInfoStep, { BasicInfoValues } from '@/components/auth/BasicInfoStep';
import VerificationStep from '@/components/auth/VerificationStep';
import CalendarStep from '@/components/auth/CalendarStep';
import { LucideCheck } from 'lucide-react';

const StudentRegister = () => {
    const [step, setStep] = React.useState(1);
    const [formData, setFormData] = React.useState<Partial<BasicInfoValues>>({});
    const navigate = useNavigate();

    const handleNext = (data: Partial<BasicInfoValues>) => {
        setFormData(prev => ({ ...prev, ...data }));
        setStep(step + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleBack = () => {
        setStep(step - 1);
    };

    const handleComplete = () => {
        // Navigate to student profile setup or dashboard
        navigate('/student/dashboard');
    };

    const steps = [
        { id: 1, name: 'Information' },
        { id: 2, name: 'Verification' },
        { id: 3, name: 'Calendar' },
    ];

    return (
        <div className="min-h-screen bg-muted/30 py-12 px-6">
            <div className="max-w-2xl mx-auto">
                <div className="text-center mb-10">
                    <Link to="/" className="inline-flex items-center gap-2 mb-8">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">L</span>
                        </div>
                        <span className="text-2xl font-bold tracking-tight text-foreground">LiveExpert<span className="text-primary">.ai</span></span>
                    </Link>
                    <h1 className="text-3xl font-bold">Create your Student Account</h1>
                </div>

                {/* Progress Bar */}
                <div className="flex justify-between items-center mb-12 px-4 relative">
                    <div className="absolute top-1/2 left-0 w-full h-0.5 bg-muted -translate-y-1/2 -z-10" />
                    <div
                        className="absolute top-1/2 left-0 h-0.5 bg-primary -translate-y-1/2 -z-10 transition-all duration-500"
                        style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
                    />

                    {steps.map((s) => (
                        <div key={s.id} className="flex flex-col items-center gap-2">
                            <div
                                className={`w-10 h-10 rounded-full flex items-center justify-center border-4 transition-all duration-300 ${step >= s.id ? 'bg-primary border-primary text-white' : 'bg-background border-muted text-muted-foreground'
                                    }`}
                            >
                                {step > s.id ? <LucideCheck className="w-5 h-5" /> : s.id}
                            </div>
                            <span className={`text-xs font-semibold ${step >= s.id ? 'text-foreground' : 'text-muted-foreground'}`}>
                                {s.name}
                            </span>
                        </div>
                    ))}
                </div>

                <div className="bg-card border rounded-3xl p-8 md:p-10 shadow-sm transition-all">
                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                            >
                                <BasicInfoStep initialData={formData} onNext={handleNext} />
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                            >
                                <VerificationStep
                                    email={formData.email || ''}
                                    phone={formData.phone || ''}
                                    onVerify={() => setStep(3)}
                                    onBack={handleBack}
                                />
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                            >
                                <CalendarStep onComplete={handleComplete} />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                <p className="text-center text-sm text-muted-foreground mt-8">
                    Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Sign In</Link>
                </p>
            </div>
        </div>
    );
};

export default StudentRegister;
