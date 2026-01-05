import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import SpecialtiesStep from '@/components/tutor/SpecialtiesStep';
import BioStep from '@/components/tutor/BioStep';
import ExperienceStep from '@/components/tutor/ExperienceStep';
import CertificationStep from '@/components/tutor/CertificationStep';
import { LucideCheck, LucideChevronLeft } from 'lucide-react';

const TutorProfileSetup = () => {
    const [step, setStep] = React.useState(1);
    const [formData, setFormData] = React.useState<any>({});
    const navigate = useNavigate();

    const handleNext = (data: any) => {
        setFormData((prev: any) => ({ ...prev, ...data }));
        setStep(step + 1);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleBack = () => {
        setStep(step - 1);
    };

    const handleComplete = () => {
        navigate('/tutor/dashboard');
    };

    const steps = [
        { id: 1, name: 'Specialties' },
        { id: 2, name: 'Biography' },
        { id: 3, name: 'Experience' },
        { id: 4, name: 'Submission' },
    ];

    return (
        <div className="min-h-screen bg-muted/30 py-12 px-6">
            <div className="max-w-3xl mx-auto">
                <div className="flex items-center justify-between mb-8">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold">L</span>
                        </div>
                    </Link>
                    <div className="flex gap-2">
                        {steps.map((s) => (
                            <div
                                key={s.id}
                                className={`h-1.5 w-12 rounded-full transition-all duration-500 ${step >= s.id ? 'bg-primary' : 'bg-muted'
                                    }`}
                            />
                        ))}
                    </div>
                    <button
                        onClick={() => navigate('/tutor/dashboard')}
                        className="text-xs font-bold text-muted-foreground hover:text-foreground underline underline-offset-4"
                    >
                        Draft & Exit
                    </button>
                </div>

                <div className="mb-10">
                    <h1 className="text-3xl font-bold mb-2">Build Your Expert Profile</h1>
                    <p className="text-muted-foreground">Step {step}: {steps[step - 1].name}</p>
                </div>

                <div className="bg-card border rounded-3xl p-8 md:p-10 shadow-sm">
                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                            >
                                <SpecialtiesStep initialData={formData} onNext={handleNext} />
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                            >
                                <BioStep initialData={formData} onNext={handleNext} onBack={handleBack} />
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                            >
                                <ExperienceStep initialData={formData} onNext={handleNext} onBack={handleBack} />
                            </motion.div>
                        )}

                        {step === 4 && (
                            <motion.div
                                key="step4"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                            >
                                <CertificationStep onComplete={handleComplete} onBack={handleBack} />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

export default TutorProfileSetup;
