import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 py-16">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-xl">L</span>
                            </div>
                            <span className="text-xl font-bold tracking-tight text-white">LiveExpert<span className="text-primary">.ai</span></span>
                        </Link>
                        <p className="text-sm leading-relaxed mb-6">
                            Empowering students globally with live 1-on-1 sessions from industry professionals.
                            Find your perfect mentor today.
                        </p>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Platform</h4>
                        <ul className="space-y-4 text-sm">
                            <li><Link to="/find-tutor" className="hover:text-primary transition-colors">Find Tutors</Link></li>
                            <li><Link to="/available-courses" className="hover:text-primary transition-colors">Courses</Link></li>
                            <li><Link to="/how-it-works" className="hover:text-primary transition-colors">How it works</Link></li>
                            <li><Link to="/pricing" className="hover:text-primary transition-colors">Pricing</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Company</h4>
                        <ul className="space-y-4 text-sm">
                            <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
                            <li><Link to="/blogs" className="hover:text-primary transition-colors">Blogs</Link></li>
                            <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
                            <li><Link to="/careers" className="hover:text-primary transition-colors">Careers</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6 uppercase text-xs tracking-widest">Support</h4>
                        <ul className="space-y-4 text-sm">
                            <li><Link to="/help" className="hover:text-primary transition-colors">Help Center</Link></li>
                            <li><Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                            <li><Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
                            <li><Link to="/disputes" className="hover:text-primary transition-colors">Disputes</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
                    <p>© 2026 LiveExpert.ai. All rights reserved.</p>
                    <div className="flex gap-6">
                        <span>Made with ❤️ for Learners</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
