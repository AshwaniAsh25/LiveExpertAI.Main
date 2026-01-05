import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LucideLock, LucideEye, LucideEyeOff, LucideCheckCircle2, LucideX } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-hot-toast';

const resetPasswordSchema = z.object({
    password: z.string()
        .min(8, 'Password must be at least 8 characters')
        .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
        .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
        .regex(/[0-9]/, 'Password must contain at least one number'),
    confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
});

type ResetPasswordForm = z.infer<typeof resetPasswordSchema>;

const ResetPassword = () => {
    const navigate = useNavigate();
    const { token } = useParams<{ token: string }>();
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors, isSubmitting },
    } = useForm<ResetPasswordForm>({
        resolver: zodResolver(resetPasswordSchema),
    });

    const password = watch('password', '');

    // Password strength calculation
    const getPasswordStrength = (pwd: string) => {
        let strength = 0;
        if (pwd.length >= 8) strength++;
        if (pwd.length >= 12) strength++;
        if (/[A-Z]/.test(pwd)) strength++;
        if (/[a-z]/.test(pwd)) strength++;
        if (/[0-9]/.test(pwd)) strength++;
        if (/[^A-Za-z0-9]/.test(pwd)) strength++;
        return strength;
    };

    const strength = getPasswordStrength(password);
    const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong', 'Excellent'][strength];
    const strengthColor = ['', 'bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500', 'bg-green-600', 'bg-green-700'][strength];

    const onSubmit = async (data: ResetPasswordForm) => {
        try {
            // TODO: Replace with actual API call
            // await api.post('/auth/reset-password', { 
            //   token, 
            //   password: data.password 
            // });

            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            setIsSuccess(true);
            toast.success('Password reset successful!');

            // Redirect to login after 3 seconds
            setTimeout(() => navigate('/login'), 3000);
        } catch (error) {
            toast.error('Failed to reset password. Link may be expired.');
        }
    };

    if (isSuccess) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-green-50 via-background to-blue-50 flex items-center justify-center p-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-md"
                >
                    <div className="bg-white rounded-[40px] shadow-2xl p-10 text-center">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: 'spring' }}
                            className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"
                        >
                            <LucideCheckCircle2 className="w-10 h-10 text-green-600" />
                        </motion.div>

                        <h1 className="text-2xl font-bold mb-3">Password Reset Successful!</h1>
                        <p className="text-muted-foreground mb-8">
                            Your password has been updated successfully. You can now login with your new password.
                        </p>

                        <Button
                            onClick={() => navigate('/login')}
                            className="w-full rounded-2xl py-6 font-bold"
                        >
                            Continue to Login
                        </Button>

                        <p className="text-xs text-muted-foreground mt-4">
                            Redirecting automatically in 3 seconds...
                        </p>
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
                    {/* Header */}
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <LucideLock className="w-8 h-8 text-primary" />
                        </div>
                        <h1 className="text-3xl font-bold mb-2">Reset Password</h1>
                        <p className="text-muted-foreground">
                            Create a strong new password for your account
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        {/* New Password */}
                        <div>
                            <label className="block text-sm font-bold mb-2">New Password</label>
                            <div className="relative">
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    placeholder="Enter new password"
                                    {...register('password')}
                                    className={`w-full px-4 py-4 pr-12 rounded-2xl border-2 outline-none transition-all ${errors.password
                                            ? 'border-red-300 focus:border-red-500'
                                            : 'border-gray-200 focus:border-primary'
                                        }`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                >
                                    {showPassword ? <LucideEyeOff className="w-5 h-5" /> : <LucideEye className="w-5 h-5" />}
                                </button>
                            </div>

                            {/* Password Strength Meter */}
                            {password && (
                                <div className="mt-3">
                                    <div className="flex gap-1 mb-2">
                                        {[1, 2, 3, 4, 5, 6].map((level) => (
                                            <div
                                                key={level}
                                                className={`h-1 flex-1 rounded-full transition-all ${level <= strength ? strengthColor : 'bg-gray-200'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                    <p className={`text-xs font-bold ${strength >= 4 ? 'text-green-600' : 'text-orange-600'}`}>
                                        Password Strength: {strengthLabel}
                                    </p>
                                </div>
                            )}

                            {errors.password && (
                                <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                                    <LucideX className="w-3 h-3" /> {errors.password.message}
                                </p>
                            )}
                        </div>

                        {/* Confirm Password */}
                        <div>
                            <label className="block text-sm font-bold mb-2">Confirm Password</label>
                            <div className="relative">
                                <input
                                    type={showConfirmPassword ? 'text' : 'password'}
                                    placeholder="Confirm new password"
                                    {...register('confirmPassword')}
                                    className={`w-full px-4 py-4 pr-12 rounded-2xl border-2 outline-none transition-all ${errors.confirmPassword
                                            ? 'border-red-300 focus:border-red-500'
                                            : 'border-gray-200 focus:border-primary'
                                        }`}
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                                >
                                    {showConfirmPassword ? <LucideEyeOff className="w-5 h-5" /> : <LucideEye className="w-5 h-5" />}
                                </button>
                            </div>
                            {errors.confirmPassword && (
                                <p className="text-red-500 text-xs mt-2 flex items-center gap-1">
                                    <LucideX className="w-3 h-3" /> {errors.confirmPassword.message}
                                </p>
                            )}
                        </div>

                        {/* Password Requirements */}
                        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 text-xs">
                            <p className="font-bold text-blue-900 mb-2">Password must contain:</p>
                            <ul className="space-y-1 text-blue-800">
                                <li className="flex items-center gap-2">
                                    <LucideCheckCircle2 className={`w-3 h-3 ${password.length >= 8 ? 'text-green-600' : 'text-gray-400'}`} />
                                    At least 8 characters
                                </li>
                                <li className="flex items-center gap-2">
                                    <LucideCheckCircle2 className={`w-3 h-3 ${/[A-Z]/.test(password) ? 'text-green-600' : 'text-gray-400'}`} />
                                    One uppercase letter
                                </li>
                                <li className="flex items-center gap-2">
                                    <LucideCheckCircle2 className={`w-3 h-3 ${/[a-z]/.test(password) ? 'text-green-600' : 'text-gray-400'}`} />
                                    One lowercase letter
                                </li>
                                <li className="flex items-center gap-2">
                                    <LucideCheckCircle2 className={`w-3 h-3 ${/[0-9]/.test(password) ? 'text-green-600' : 'text-gray-400'}`} />
                                    One number
                                </li>
                            </ul>
                        </div>

                        <Button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-6 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20"
                        >
                            {isSubmitting ? (
                                <span className="flex items-center justify-center gap-2">
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Resetting Password...
                                </span>
                            ) : (
                                'Reset Password'
                            )}
                        </Button>
                    </form>
                </div>
            </motion.div>
        </div>
    );
};

export default ResetPassword;
