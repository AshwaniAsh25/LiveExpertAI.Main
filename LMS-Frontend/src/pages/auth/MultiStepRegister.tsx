import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LucideUser,
    LucideMail,
    LucidePhone,
    LucideLock,
    LucideCheck,
    LucideArrowRight,
    LucideArrowLeft,
    LucideCalendar,
    LucideGlobe,
    LucideShield
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-hot-toast';

const registrationSchema = z.object({
    role: z.enum(['student', 'tutor']),
    fullName: z.string().min(3, 'Name must be at least 3 characters'),
    username: z.string().min(3, 'Username must be at least 3 characters'),
    email: z.string().email('Invalid email address'),
    phone: z.string().min(10, 'Invalid phone number'),
    whatsapp: z.string().optional(),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string(),
    country: z.string().min(1, 'Please select a country'),
    agreeToTerms: z.boolean().refine(val => val === true, 'You must agree to terms'),
}).refine(data => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
});

type RegistrationForm = z.infer<typeof registrationSchema>;

const MultiStepRegister = () => {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(1);
    const [selectedRole, setSelectedRole] = useState<'student' | 'tutor' | null>(null);
    const [emailOtp, setEmailOtp] = useState('');
    const [whatsappOtp, setWhatsappOtp] = useState('');
    const [otpSent, setOtpSent] = useState({ email: false, whatsapp: false });
    const [verified, setVerified] = useState({ email: false, whatsapp: false });

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors },
    } = useForm<RegistrationForm>({
        resolver: zodResolver(registrationSchema),
    });

    const password = watch('password');
    const phone = watch('phone');
    const whatsappSameAsPhone = watch('whatsapp') === phone;

    const steps = [
        { number: 1, title: 'Choose Role', icon: <LucideUser className="w-5 h-5" /> },
        { number: 2, title: 'Basic Info', icon: <LucideMail className="w-5 h-5" /> },
        { number: 3, title: 'Verification', icon: <LucideShield className="w-5 h-5" /> },
        { number: 4, title: 'Calendar', icon: <LucideCalendar className="w-5 h-5" /> },
    ];

    const getPasswordStrength = (pwd: string) => {
        if (!pwd) return 0;
        let strength = 0;
        if (pwd.length >= 8) strength++;
        if (pwd.length >= 12) strength++;
        if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) strength++;
        if (/\d/.test(pwd)) strength++;
        if (/[^a-zA-Z\d]/.test(pwd)) strength++;
        return strength;
    };

    const passwordStrength = getPasswordStrength(password || '');
    const strengthLabels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong'];
    const strengthColors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-blue-500', 'bg-green-500', 'bg-green-600'];

    const sendEmailOtp = async () => {
        // TODO: API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setOtpSent({ ...otpSent, email: true });
        toast.success('OTP sent to your email!');
    };

    const sendWhatsAppOtp = async () => {
        // TODO: API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setOtpSent({ ...otpSent, whatsapp: true });
        toast.success('OTP sent to your WhatsApp!');
    };

    const verifyEmailOtp = async () => {
        if (emailOtp.length !== 6) {
            toast.error('Please enter 6-digit OTP');
            return;
        }
        // TODO: API verification
        await new Promise(resolve => setTimeout(resolve, 1000));
        setVerified({ ...verified, email: true });
        toast.success('Email verified successfully!');
    };

    const verifyWhatsAppOtp = async () => {
        if (whatsappOtp.length !== 6) {
            toast.error('Please enter 6-digit OTP');
            return;
        }
        // TODO: API verification
        await new Promise(resolve => setTimeout(resolve, 1000));
        setVerified({ ...verified, whatsapp: true });
        toast.success('WhatsApp verified successfully!');
    };

    const connectGoogleCalendar = () => {
        toast.success('Redirecting to Google Calendar...');
        // TODO: OAuth flow
    };

    const connectOutlookCalendar = () => {
        toast.success('Redirecting to Outlook Calendar...');
        // TODO: OAuth flow
    };

    const onSubmit = async (data: RegistrationForm) => {
        if (currentStep === 1 && selectedRole) {
            setValue('role', selectedRole);
            setCurrentStep(2);
            return;
        }

        if (currentStep === 2) {
            setCurrentStep(3);
            return;
        }

        if (currentStep === 3) {
            if (!verified.email) {
                toast.error('Please verify your email first');
                return;
            }
            setCurrentStep(4);
            return;
        }

        if (currentStep === 4) {
            // Final submission
            try {
                // TODO: API call
                await new Promise(resolve => setTimeout(resolve, 1500));

                toast.success('Registration successful!');
                navigate(`/${selectedRole}/dashboard`);
            } catch (error) {
                toast.error('Registration failed');
            }
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary/5 via-purple-50 to-blue-50 flex items-center justify-center p-6">
            <div className="w-full max-w-4xl">
                {/* Progress Steps */}
                <div className="bg-white rounded-[32px] p-8 mb-6 shadow-lg">
                    <div className="flex items-center justify-between">
                        {steps.map((step, index) => (
                            <React.Fragment key={step.number}>
                                <div className="flex flex-col items-center gap-2 flex-1">
                                    <div
                                        className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${currentStep >= step.number
                                                ? 'bg-primary text-white shadow-lg shadow-primary/30'
                                                : 'bg-gray-200 text-gray-400'
                                            }`}
                                    >
                                        {currentStep > step.number ? (
                                            <LucideCheck className="w-6 h-6" />
                                        ) : (
                                            step.icon
                                        )}
                                    </div>
                                    <p
                                        className={`text-xs font-bold text-center ${currentStep >= step.number ? 'text-foreground' : 'text-muted-foreground'
                                            }`}
                                    >
                                        {step.title}
                                    </p>
                                </div>
                                {index < steps.length - 1 && (
                                    <div
                                        className={`h-1 flex-1 mx-2 rounded-full transition-all ${currentStep > step.number ? 'bg-primary' : 'bg-gray-200'
                                            }`}
                                    />
                                )}
                            </React.Fragment>
                        ))}
                    </div>
                </div>

                {/* Form Card */}
                <div className="bg-white rounded-[40px] p-10 shadow-2xl">
                    <form onSubmit={handleSubmit(onSubmit)}>
                        <AnimatePresence mode="wait">
                            {/* Step 1: Choose Role */}
                            {currentStep === 1 && (
                                <Step1ChooseRole
                                    selectedRole={selectedRole}
                                    onSelectRole={setSelectedRole}
                                />
                            )}

                            {/* Step 2: Basic Information */}
                            {currentStep === 2 && (
                                <Step2BasicInfo
                                    register={register}
                                    errors={errors}
                                    password={password}
                                    passwordStrength={passwordStrength}
                                    strengthLabels={strengthLabels}
                                    strengthColors={strengthColors}
                                    phone={phone}
                                    onWhatsappSameAsPhone={() => setValue('whatsapp', phone)}
                                />
                            )}

                            {/* Step 3: Verification */}
                            {currentStep === 3 && (
                                <Step3Verification
                                    emailOtp={emailOtp}
                                    setEmailOtp={setEmailOtp}
                                    whatsappOtp={whatsappOtp}
                                    setWhatsappOtp={setWhatsappOtp}
                                    otpSent={otpSent}
                                    verified={verified}
                                    onSendEmailOtp={sendEmailOtp}
                                    onSendWhatsAppOtp={sendWhatsAppOtp}
                                    onVerifyEmailOtp={verifyEmailOtp}
                                    onVerifyWhatsAppOtp={verifyWhatsAppOtp}
                                />
                            )}

                            {/* Step 4: Calendar Connection */}
                            {currentStep === 4 && (
                                <Step4Calendar
                                    onConnectGoogle={connectGoogleCalendar}
                                    onConnectOutlook={connectOutlookCalendar}
                                />
                            )}
                        </AnimatePresence>

                        {/* Navigation Buttons */}
                        <div className="flex gap-4 mt-8 pt-8 border-t">
                            {currentStep > 1 && (
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={() => setCurrentStep(currentStep - 1)}
                                    className="flex-1 rounded-2xl py-6"
                                >
                                    <LucideArrowLeft className="w-5 h-5 mr-2" /> Previous
                                </Button>
                            )}
                            <Button
                                type="submit"
                                disabled={currentStep === 1 && !selectedRole}
                                className="flex-1 rounded-2xl py-6 font-bold shadow-lg shadow-primary/20"
                            >
                                {currentStep === 4 ? (
                                    'Complete Registration'
                                ) : (
                                    <>
                                        Next <LucideArrowRight className="w-5 h-5 ml-2" />
                                    </>
                                )}
                            </Button>
                        </div>
                    </form>

                    <p className="text-center text-sm text-muted-foreground mt-6">
                        Already have an account?{' '}
                        <button
                            onClick={() => navigate('/login')}
                            className="text-primary font-bold hover:underline"
                        >
                            Login here
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

// Step 1: Choose Role
const Step1ChooseRole = ({ selectedRole, onSelectRole }: any) => (
    <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-6"
    >
        <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">Choose Your Role</h2>
            <p className="text-muted-foreground">Select how you want to use LiveExpert.AI</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <button
                type="button"
                onClick={() => onSelectRole('student')}
                className={`p-8 rounded-3xl border-2 transition-all hover:scale-105 ${selectedRole === 'student'
                        ? 'border-primary bg-primary/5 shadow-lg'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
            >
                <div className="text-center">
                    <div className={`w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center ${selectedRole === 'student' ? 'bg-primary text-white' : 'bg-muted'
                        }`}>
                        <LucideUser className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Student</h3>
                    <p className="text-sm text-muted-foreground">
                        Learn from expert tutors and enhance your skills
                    </p>
                </div>
            </button>

            <button
                type="button"
                onClick={() => onSelectRole('tutor')}
                className={`p-8 rounded-3xl border-2 transition-all hover:scale-105 ${selectedRole === 'tutor'
                        ? 'border-primary bg-primary/5 shadow-lg'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
            >
                <div className="text-center">
                    <div className={`w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center ${selectedRole === 'tutor' ? 'bg-primary text-white' : 'bg-muted'
                        }`}>
                        <LucideUser className="w-10 h-10" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">Tutor</h3>
                    <p className="text-sm text-muted-foreground">
                        Share your expertise and earn by teaching
                    </p>
                </div>
            </button>
        </div>
    </motion.div>
);

// Step 2: Basic Information
const Step2BasicInfo = ({ register, errors, password, passwordStrength, strengthLabels, strengthColors, phone, onWhatsappSameAsPhone }: any) => (
    <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-6"
    >
        <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">Basic Information</h2>
            <p className="text-muted-foreground">Tell us about yourself</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Full Name */}
            <div>
                <label className="block text-sm font-bold mb-2">Full Name *</label>
                <input
                    {...register('fullName')}
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                />
                {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
            </div>

            {/* Username */}
            <div>
                <label className="block text-sm font-bold mb-2">Username *</label>
                <input
                    {...register('username')}
                    placeholder="johndoe"
                    className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                />
                {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username.message}</p>}
            </div>

            {/* Email */}
            <div>
                <label className="block text-sm font-bold mb-2">Email *</label>
                <input
                    {...register('email')}
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
            </div>

            {/* Phone */}
            <div>
                <label className="block text-sm font-bold mb-2">Phone Number *</label>
                <input
                    {...register('phone')}
                    type="tel"
                    placeholder="+91 9876543210"
                    className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
            </div>

            {/* WhatsApp */}
            <div className="md:col-span-2">
                <label className="block text-sm font-bold mb-2">WhatsApp Number</label>
                <div className="flex gap-3">
                    <input
                        {...register('whatsapp')}
                        type="tel"
                        placeholder="+91 9876543210"
                        className="flex-1 px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                    />
                    <Button
                        type="button"
                        onClick={onWhatsappSameAsPhone}
                        variant="outline"
                        className="rounded-2xl"
                    >
                        Same as Phone
                    </Button>
                </div>
            </div>

            {/* Country */}
            <div>
                <label className="block text-sm font-bold mb-2">Country *</label>
                <select
                    {...register('country')}
                    className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                >
                    <option value="">Select Country</option>
                    <option value="IN">India</option>
                    <option value="US">United States</option>
                    <option value="UK">United Kingdom</option>
                    <option value="CA">Canada</option>
                    <option value="AU">Australia</option>
                </select>
                {errors.country && <p className="text-red-500 text-xs mt-1">{errors.country.message}</p>}
            </div>

            {/* Password */}
            <div className="md:col-span-2">
                <label className="block text-sm font-bold mb-2">Password *</label>
                <input
                    {...register('password')}
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                />
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password.message}</p>}

                {/* Password Strength */}
                {password && (
                    <div className="mt-3">
                        <div className="flex gap-1 mb-2">
                            {[...Array(6)].map((_, i) => (
                                <div
                                    key={i}
                                    className={`h-1 flex-1 rounded-full transition-all ${i < passwordStrength ? strengthColors[passwordStrength - 1] : 'bg-gray-200'
                                        }`}
                                />
                            ))}
                        </div>
                        <p className={`text-xs font-bold ${strengthColors[passwordStrength - 1]?.replace('bg-', 'text-')}`}>
                            {strengthLabels[passwordStrength - 1]}
                        </p>
                    </div>
                )}
            </div>

            {/* Confirm Password */}
            <div className="md:col-span-2">
                <label className="block text-sm font-bold mb-2">Confirm Password *</label>
                <input
                    {...register('confirmPassword')}
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                />
                {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>}
            </div>

            {/* Terms */}
            <div className="md:col-span-2">
                <label className="flex items-start gap-3 cursor-pointer">
                    <input
                        {...register('agreeToTerms')}
                        type="checkbox"
                        className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary mt-0.5"
                    />
                    <span className="text-sm">
                        I agree to the{' '}
                        <a href="/terms" className="text-primary font-bold hover:underline">
                            Terms & Conditions
                        </a>{' '}
                        and{' '}
                        <a href="/privacy" className="text-primary font-bold hover:underline">
                            Privacy Policy
                        </a>
                    </span>
                </label>
                {errors.agreeToTerms && <p className="text-red-500 text-xs mt-1">{errors.agreeToTerms.message}</p>}
            </div>
        </div>
    </motion.div>
);

// Step 3: Verification
const Step3Verification = ({ emailOtp, setEmailOtp, whatsappOtp, setWhatsappOtp, otpSent, verified, onSendEmailOtp, onSendWhatsAppOtp, onVerifyEmailOtp, onVerifyWhatsAppOtp }: any) => (
    <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-6"
    >
        <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">Verify Your Identity</h2>
            <p className="text-muted-foreground">We'll send OTP codes to verify your contact details</p>
        </div>

        {/* Email Verification */}
        <div className="bg-muted/30 rounded-3xl p-6">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${verified.email ? 'bg-green-500 text-white' : 'bg-primary/10 text-primary'
                        }`}>
                        {verified.email ? <LucideCheck className="w-5 h-5" /> : <LucideMail className="w-5 h-5" />}
                    </div>
                    <div>
                        <h3 className="font-bold">Email Verification</h3>
                        <p className="text-xs text-muted-foreground">Required</p>
                    </div>
                </div>
                {verified.email && (
                    <span className="text-green-600 text-sm font-bold">Verified ✓</span>
                )}
            </div>

            {!verified.email && (
                <div className="space-y-3">
                    {!otpSent.email ? (
                        <Button
                            type="button"
                            onClick={onSendEmailOtp}
                            className="w-full rounded-2xl"
                        >
                            Send OTP to Email
                        </Button>
                    ) : (
                        <div className="flex gap-3">
                            <input
                                value={emailOtp}
                                onChange={(e) => setEmailOtp(e.target.value)}
                                maxLength={6}
                                placeholder="Enter 6-digit OTP"
                                className="flex-1 px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all text-center text-lg font-bold tracking-widest"
                            />
                            <Button
                                type="button"
                                onClick={onVerifyEmailOtp}
                                className="rounded-2xl px-6"
                            >
                                Verify
                            </Button>
                        </div>
                    )}
                    {otpSent.email && (
                        <button
                            type="button"
                            onClick={onSendEmailOtp}
                            className="text-sm text-primary hover:underline"
                        >
                            Resend OTP
                        </button>
                    )}
                </div>
            )}
        </div>

        {/* WhatsApp Verification */}
        <div className="bg-muted/30 rounded-3xl p-6">
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${verified.whatsapp ? 'bg-green-500 text-white' : 'bg-green-100 text-green-600'
                        }`}>
                        {verified.whatsapp ? <LucideCheck className="w-5 h-5" /> : <LucidePhone className="w-5 h-5" />}
                    </div>
                    <div>
                        <h3 className="font-bold">WhatsApp Verification</h3>
                        <p className="text-xs text-muted-foreground">Optional</p>
                    </div>
                </div>
                {verified.whatsapp && (
                    <span className="text-green-600 text-sm font-bold">Verified ✓</span>
                )}
            </div>

            {!verified.whatsapp && (
                <div className="space-y-3">
                    {!otpSent.whatsapp ? (
                        <Button
                            type="button"
                            onClick={onSendWhatsAppOtp}
                            variant="outline"
                            className="w-full rounded-2xl"
                        >
                            Send OTP to WhatsApp
                        </Button>
                    ) : (
                        <div className="flex gap-3">
                            <input
                                value={whatsappOtp}
                                onChange={(e) => setWhatsappOtp(e.target.value)}
                                maxLength={6}
                                placeholder="Enter 6-digit OTP"
                                className="flex-1 px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all text-center text-lg font-bold tracking-widest"
                            />
                            <Button
                                type="button"
                                onClick={onVerifyWhatsAppOtp}
                                variant="outline"
                                className="rounded-2xl px-6"
                            >
                                Verify
                            </Button>
                        </div>
                    )}
                    {otpSent.whatsapp && (
                        <button
                            type="button"
                            onClick={onSendWhatsAppOtp}
                            className="text-sm text-primary hover:underline"
                        >
                            Resend OTP
                        </button>
                    )}
                </div>
            )}
        </div>
    </motion.div>
);

// Step 4: Calendar Connection
const Step4Calendar = ({ onConnectGoogle, onConnectOutlook }: any) => (
    <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-6"
    >
        <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">Connect Your Calendar</h2>
            <p className="text-muted-foreground">Sync your sessions with your calendar (Optional)</p>
        </div>

        <div className="space-y-4">
            <button
                type="button"
                onClick={onConnectGoogle}
                className="w-full p-6 rounded-3xl border-2 border-gray-200 hover:border-primary transition-all flex items-center gap-4 group"
            >
                <div className="w-12 h-12 rounded-2xl bg-red-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <LucideCalendar className="w-6 h-6 text-red-600" />
                </div>
                <div className="flex-1 text-left">
                    <h3 className="font-bold">Google Calendar</h3>
                    <p className="text-sm text-muted-foreground">Sync with your Google Calendar</p>
                </div>
                <LucideArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </button>

            <button
                type="button"
                onClick={onConnectOutlook}
                className="w-full p-6 rounded-3xl border-2 border-gray-200 hover:border-primary transition-all flex items-center gap-4 group"
            >
                <div className="w-12 h-12 rounded-2xl bg-blue-100 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <LucideCalendar className="w-6 h-6 text-blue-600" />
                </div>
                <div className="flex-1 text-left">
                    <h3 className="font-bold">Outlook Calendar</h3>
                    <p className="text-sm text-muted-foreground">Sync with your Outlook Calendar</p>
                </div>
                <LucideArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </button>

            <button
                type="button"
                className="w-full p-4 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
                Skip for now
            </button>
        </div>

        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 mt-6">
            <p className="text-sm text-blue-900">
                <strong>Why connect your calendar?</strong> Automatically sync your sessions, get reminders, and avoid scheduling conflicts.
            </p>
        </div>
    </motion.div>
);

export default MultiStepRegister;
