import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/common/Button';
import { useLoginMutation } from '@/features/auth/authApi';
import { useAppDispatch } from '@/app/hooks';
import { loginSuccess } from '@/features/auth/authSlice';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { LucideMail, LucideLock, LucideEye, LucideEyeOff } from 'lucide-react';

const loginSchema = z.object({
    email: z.string().email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    rememberMe: z.boolean().optional(),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const LoginForm = () => {
    const [showPassword, setShowPassword] = React.useState(false);
    const [login, { isLoading }] = useLoginMutation();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
    });

    const onSubmit = async (data: LoginFormValues) => {
        try {
            const result = await login({ email: data.email, password: data.password }).unwrap();
            dispatch(loginSuccess({
                user: result.user,
                token: result.accessToken || result.token
            }));
            toast.success('LoggedIn Successfully');

            // Role-based redirection
            const role = result.user?.role?.toLowerCase();
            if (role === 'admin') {
                navigate('/admin/dashboard');
            } else if (role === 'tutor') {
                navigate('/tutor/dashboard');
            } else {
                navigate('/student/dashboard');
            }
        } catch (err: any) {
            toast.error(err?.data?.message || 'Login failed. Please check your credentials.');
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Email Address</label>
                <div className="relative">
                    <LucideMail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                        {...register('email')}
                        type="email"
                        placeholder="name@example.com"
                        className="w-full bg-background border rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary outline-none transition-all"
                    />
                </div>
                {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
            </div>

            <div className="space-y-2">
                <div className="flex justify-between">
                    <label className="text-sm font-medium text-foreground">Password</label>
                    <button
                        type="button"
                        onClick={() => navigate('/forgot-password')}
                        className="text-xs text-primary hover:underline"
                    >
                        Forgot password?
                    </button>
                </div>
                <div className="relative">
                    <LucideLock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                        {...register('password')}
                        type={showPassword ? 'text' : 'password'}
                        placeholder="••••••••"
                        className="w-full bg-background border rounded-lg pl-10 pr-10 py-2 text-sm focus:ring-2 focus:ring-primary outline-none transition-all"
                    />
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2"
                    >
                        {showPassword ? <LucideEyeOff className="w-4 h-4 text-muted-foreground" /> : <LucideEye className="w-4 h-4 text-muted-foreground" />}
                    </button>
                </div>
                {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
            </div>

            <div className="flex items-center gap-2">
                <input {...register('rememberMe')} type="checkbox" id="rememberMe" className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary" />
                <label htmlFor="rememberMe" className="text-sm text-muted-foreground">Remember me for 30 days</label>
            </div>

            <Button type="submit" className="w-full py-6 rounded-xl font-bold text-base" disabled={isLoading}>
                {isLoading ? 'Signing in...' : 'Sign In'}
            </Button>
        </form>
    );
};

export default LoginForm;
