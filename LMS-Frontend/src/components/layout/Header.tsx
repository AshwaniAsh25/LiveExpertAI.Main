import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/common/Button';
import { cn } from '@/utils/helpers';

const Header = () => {
    const [scrolled, setScrolled] = React.useState(false);

    React.useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b bg-white",
                scrolled ? "shadow-md py-3 border-border" : "py-5 border-gray-200"
            )}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                        <span className="text-white font-bold text-xl">L</span>
                    </div>
                    <span className="text-xl font-bold tracking-tight text-foreground">LiveExpert<span className="text-primary">.ai</span></span>
                </Link>

                <nav className="hidden md:flex items-center gap-8">
                    <Link to="/find-tutors" className="text-sm font-medium hover:text-primary transition-colors">Find Tutors</Link>
                    <a href="#courses" className="text-sm font-medium hover:text-primary transition-colors">Courses</a>
                    <a href="#about" className="text-sm font-medium hover:text-primary transition-colors">About Us</a>
                </nav>

                <div className="flex items-center gap-3">
                    <Button variant="ghost" size="sm" asChild>
                        <Link to="/login">Login</Link>
                    </Button>
                    <Button size="sm" className="rounded-full" asChild>
                        <Link to="/register">Get Started</Link>
                    </Button>
                </div>
            </div>
        </header>
    );
};

export default Header;
