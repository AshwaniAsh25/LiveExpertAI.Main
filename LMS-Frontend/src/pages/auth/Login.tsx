import React from 'react';
import { Link } from 'react-router-dom';
import LoginForm from '@/components/auth/LoginForm';
import { Button } from '@/components/common/Button';
import { motion } from 'framer-motion';

const Login = () => {
    return (
        <div className="min-h-screen flex flex-col md:flex-row bg-background">
            {/* Left Side: Branding/Image */}
            <div className="hidden md:flex md:w-1/2 bg-slate-900 items-center justify-center p-12 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/10" />
                <div className="relative z-10 max-w-md text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mb-8 inline-flex w-20 h-20 bg-primary rounded-2xl items-center justify-center"
                    >
                        <span className="text-white text-4xl font-bold">L</span>
                    </motion.div>
                    <h2 className="text-3xl font-bold text-white mb-4">Master Your Skills with Expert Tutors</h2>
                    <p className="text-slate-400 text-lg">Join our community of over 5000+ students and start your learning journey today.</p>
                </div>
            </div>

            {/* Right Side: Form */}
            <div className="w-full md:w-1/2 flex items-center justify-center p-6 md:p-12">
                <div className="w-full max-w-md">
                    <div className="mb-10 text-center md:text-left">
                        <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
                        <p className="text-muted-foreground">Sign in to your account to continue</p>
                    </div>

                    <LoginForm />

                    <div className="mt-8 relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
                        </div>
                    </div>

                    <div className="mt-8">
                        <Button variant="outline" className="w-full h-11 flex items-center justify-center gap-3">
                            <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
                            Sign in with Google
                        </Button>
                    </div>

                    <p className="mt-8 text-center text-sm text-muted-foreground">
                        Don't have an account?{' '}
                        <Link to="/register/student" className="text-primary font-semibold hover:underline">
                            Sign up for free
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
