import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/common/Button';
import { LucideUser, LucideMail, LucidePhone, LucideLock, LucideMessageSquare, LucideGlobe } from 'lucide-react';

const basicInfoSchema = z.object({
    fullName: z.string().min(2, 'Full name is required'),
    username: z.string().min(3, 'Username must be at least 3 characters'),
    email: z.string().email('Invalid email address'),
    phone: z.string().min(10, 'Valid phone number is required'),
    whatsapp: z.string().min(10, 'Valid WhatsApp number is required'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string(),
    country: z.string().min(1, 'Country is required'),
    terms: z.boolean().refine(val => val === true, 'You must accept the terms'),
}).refine(data => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
});

export type BasicInfoValues = z.infer<typeof basicInfoSchema>;

interface Props {
    onNext: (data: BasicInfoValues) => void;
    initialData?: Partial<BasicInfoValues>;
}

const BasicInfoStep = ({ onNext, initialData }: Props) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
        watch,
    } = useForm<BasicInfoValues>({
        resolver: zodResolver(basicInfoSchema),
        defaultValues: initialData,
    });

    const password = watch('password', '');
    const strength = password.length === 0 ? 0 : password.length < 8 ? 1 : password.length < 12 ? 2 : 3;

    return (
        <form onSubmit={handleSubmit(onNext)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Full Name */}
                <div className="space-y-2">
                    <label className="text-sm font-medium">Full Name</label>
                    <div className="relative">
                        <LucideUser className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            {...register('fullName')}
                            placeholder="John Doe"
                            className="w-full bg-background border rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                        />
                    </div>
                    {errors.fullName && <p className="text-xs text-destructive">{errors.fullName.message}</p>}
                </div>

                {/* Username */}
                <div className="space-y-2">
                    <label className="text-sm font-medium">Username</label>
                    <div className="relative">
                        <LucideUser className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            {...register('username')}
                            placeholder="johndoe123"
                            className="w-full bg-background border rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                        />
                    </div>
                    {errors.username && <p className="text-xs text-destructive">{errors.username.message}</p>}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Email */}
                <div className="space-y-2">
                    <label className="text-sm font-medium">Email Address</label>
                    <div className="relative">
                        <LucideMail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            {...register('email')}
                            type="email"
                            placeholder="john@example.com"
                            className="w-full bg-background border rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                        />
                    </div>
                    {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
                </div>

                {/* Country */}
                <div className="space-y-2">
                    <label className="text-sm font-medium">Country</label>
                    <div className="relative">
                        <LucideGlobe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <select
                            {...register('country')}
                            className="w-full bg-background border rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary outline-none appearance-none"
                        >
                            <option value="">Select Country</option>
                            <option value="IN">India</option>
                            <option value="US">USA</option>
                            <option value="UK">UK</option>
                            <option value="AE">UAE</option>
                        </select>
                    </div>
                    {errors.country && <p className="text-xs text-destructive">{errors.country.message}</p>}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Phone */}
                <div className="space-y-2">
                    <label className="text-sm font-medium">Phone Number</label>
                    <div className="relative">
                        <LucidePhone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            {...register('phone')}
                            placeholder="+91 9876543210"
                            className="w-full bg-background border rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                        />
                    </div>
                    {errors.phone && <p className="text-xs text-destructive">{errors.phone.message}</p>}
                </div>

                {/* WhatsApp */}
                <div className="space-y-2">
                    <label className="text-sm font-medium">WhatsApp Number</label>
                    <div className="relative">
                        <LucideMessageSquare className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            {...register('whatsapp')}
                            placeholder="+91 9876543210"
                            className="w-full bg-background border rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                        />
                    </div>
                    {errors.whatsapp && <p className="text-xs text-destructive">{errors.whatsapp.message}</p>}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Password */}
                <div className="space-y-2">
                    <label className="text-sm font-medium">Password</label>
                    <div className="relative">
                        <LucideLock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            {...register('password')}
                            type="password"
                            placeholder="••••••••"
                            className="w-full bg-background border rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                        />
                    </div>
                    <div className="flex gap-1 mt-1">
                        {[1, 2, 3].map((i) => (
                            <div key={i} className={`h-1 flex-1 rounded-full ${i <= strength ? (strength === 1 ? 'bg-red-500' : strength === 2 ? 'bg-yellow-500' : 'bg-green-500') : 'bg-muted'}`} />
                        ))}
                    </div>
                    {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
                </div>

                {/* Confirm Password */}
                <div className="space-y-2">
                    <label className="text-sm font-medium">Confirm Password</label>
                    <div className="relative">
                        <LucideLock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            {...register('confirmPassword')}
                            type="password"
                            placeholder="••••••••"
                            className="w-full bg-background border rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                        />
                    </div>
                    {errors.confirmPassword && <p className="text-xs text-destructive">{errors.confirmPassword.message}</p>}
                </div>
            </div>

            <div className="flex items-center gap-2">
                <input {...register('terms')} type="checkbox" id="terms" className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary" />
                <label htmlFor="terms" className="text-sm text-muted-foreground">
                    I agree to the <button type="button" className="text-primary hover:underline">Terms & Conditions</button>
                </label>
            </div>
            {errors.terms && <p className="text-xs text-destructive">{errors.terms.message}</p>}

            <Button type="submit" className="w-full py-6 rounded-xl font-bold text-base">
                Continue to Verification
            </Button>
        </form>
    );
};

export default BasicInfoStep;
