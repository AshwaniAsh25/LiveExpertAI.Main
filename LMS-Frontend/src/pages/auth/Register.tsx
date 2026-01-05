import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { LucideGraduationCap, LucideUserPlus, LucideArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Register = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-muted/30 flex flex-col items-center justify-center p-6">
            <div className="max-w-4xl w-full">
                <div className="text-center mb-12">
                    <Link to="/" className="inline-flex items-center gap-2 mb-8">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-xl">L</span>
                        </div>
                        <span className="text-2xl font-bold tracking-tight text-foreground">LiveExpert<span className="text-primary">.ai</span></span>
                    </Link>
                    <h1 className="text-3xl md:text-4xl font-bold mb-4">Join LiveExpert.ai</h1>
                    <p className="text-muted-foreground text-lg">Choose how you want to use the platform to get started.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Student Card */}
                    <RoleCard
                        title="I want to Learn"
                        description="Find expert tutors, join live sessions, and master new skills at your own pace."
                        icon={<LucideGraduationCap className="w-12 h-12 text-primary" />}
                        buttonText="Join as a Student"
                        onClick={() => navigate('/register/student-details')}
                    />

                    {/* Tutor Card */}
                    <RoleCard
                        title="I want to Teach"
                        description="Share your expertise, reach students globally, and grow your teaching career."
                        icon={<LucideUserPlus className="w-12 h-12 text-indigo-600" />}
                        buttonText="Join as a Tutor"
                        onClick={() => navigate('/register/tutor-details')}
                    />
                </div>

                <p className="mt-12 text-center text-sm text-muted-foreground">
                    Already have an account?{' '}
                    <Link to="/login" className="text-primary font-semibold hover:underline">
                        Sign in
                    </Link>
                </p>
            </div>
        </div>
    );
};

const RoleCard = ({ title, description, icon, buttonText, onClick }: { title: string, description: string, icon: React.ReactNode, buttonText: string, onClick: () => void }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="bg-card border rounded-3xl p-8 flex flex-col items-center text-center shadow-sm hover:shadow-xl transition-all border-border/50"
    >
        <div className="mb-8 p-6 rounded-2xl bg-muted/50">
            {icon}
        </div>
        <h3 className="text-2xl font-bold mb-4">{title}</h3>
        <p className="text-muted-foreground mb-8 line-clamp-3">
            {description}
        </p>
        <Button onClick={onClick} className="w-full py-6 rounded-2xl font-bold text-base flex items-center gap-2 group">
            {buttonText}
            <LucideArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Button>
    </motion.div>
);

export default Register;
