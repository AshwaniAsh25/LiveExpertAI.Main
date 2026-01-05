import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LucideMail, LucideArrowLeft, LucideCheckCircle2 } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-hot-toast';

const forgotPasswordSchema = z.object({
    email: z.string().email('Please enter a valid email address'),
});

type ForgotPasswordForm = z.infer<typeof forgotPasswordSchema>;

const ForgotPassword = () => {
    const navigate = useNavigate();
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [submittedEmail, setSubmittedEmail] = useState('');

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ForgotPasswordForm>({
        resolver: zodResolver(forgotPasswordSchema),
    });

    const onSubmit = async (data: ForgotPasswordForm) => {
        try {
            // TODO: Replace with actual API call
            // await api.post('/auth/forgot-password', { email: data.email });

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            setSubmittedEmail(data.email);
            setIsSubmitted(true);
            toast.success('Password reset link sent!');
        } catch (error) {
            toast.error('Failed to send reset link. Please try again.');
        }
    };

    if (isSubmitted) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-purple-50 flex items-center justify-center p-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-md"
                >
                    <div className="bg-white rounded-[40px] shadow-2xl p-10 text-center">
                        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <LucideCheckCircle2 className="w-10 h-10 text-green-600" />
                        </div>

                        <h1 className="text-2xl font-bold mb-3">Check Your Email</h1>
                        <p className="text-muted-foreground mb-6">
                            We've sent a password reset link to:
                        </p>
                        <p className="font-bold text-primary mb-8">{submittedEmail}</p>

                        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 mb-8 text-sm text-left">
                            <p className="font-bold text-blue-900 mb-2">📧 What's next?</p>
                            <ul className="space-y-1 text-blue-800">
                                <li>• Check your email inbox</li>
                                <li>• Click the reset link (valid for 1 hour)</li>
                                <li>• Create a new password</li>
                            </ul>
                        </div>

                        <div className="space-y-3">
                            <Button
                                onClick={() => navigate('/login')}
                                className="w-full rounded-2xl py-6 font-bold"
                            >
                                Back to Login
                            </Button>

                            <button
                                onClick={() => setIsSubmitted(false)}
                                className="w-full text-sm text-muted-foreground hover:text-foreground transition-colors"
                            >
                                Didn't receive the email? Try again
                            </button>
                        </div>
                    </div>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-purple-50 flex items-center justify-center p-6">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full max-w-md"
            >
                <div className="bg-white rounded-[40px] shadow-2xl p-10">
                    {/* Back Button */}
                    <button
                        onClick={() => navigate('/login')}
                        className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8 group"
                    >
                        <LucideArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                        <span className="text-sm font-medium">Back to Login</span>
                    </button>

                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <LucideMail className="w-8 h-8 text-primary" />
                        </div>
                        <h1 className="text-3xl font-bold mb-2">Forgot Password?</h1>
                        <p className="text-muted-foreground">
                            No worries! Enter your email and we'll send you reset instructions.
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold mb-2">Email Address</label>
                            <input
                                type="email"
                                placeholder="your.email@example.com"
                                {...register('email')}
                                className={`w-full px-4 py-4 rounded-2xl border-2 outline-none transition-all ${errors.email
                                        ? 'border-red-300 focus:border-red-500'
                                        : 'border-gray-200 focus:border-primary'
                                    }`}
                            />
                            {errors.email && (
                                <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                                    <span className="font-bold">!</span> {errors.email.message}
                                </p>
                            )}
                        </div>

                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-6 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20"
                        >
                            {isSubmitting ? (
                                <span className="flex items-center justify-center gap-2">
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Sending...
                                </span>
                            ) : (
                                'Send Reset Link'
                            )}
                        </Button>
                    </form>

                    {/* Help Text */}
                    <div className="mt-8 text-center">
                        <p className="text-xs text-muted-foreground">
                            Remember your password?{' '}
                            <button
                                onClick={() => navigate('/login')}
                                className="text-primary font-bold hover:underline"
                            >
                                Sign in
                            </button>
                        </p>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default ForgotPassword;
