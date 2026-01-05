import React, { useState } from 'react';
import { Button } from '@/components/common/Button';
import { motion } from 'framer-motion';
import {
    LucideShield,
    LucideUsers,
    LucideClock,
    LucideStar,
    LucideBookOpen,
    LucideVideo,
    LucideAward,
    LucideGlobe,
    LucideCheckCircle2,
    LucideArrowRight,
    LucidePlay,
    LucideQuote,
    LucideChevronDown
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Landing = () => {
    const navigate = useNavigate();
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    return (
        <div className="flex flex-col min-h-screen bg-gradient-to-b from-white via-primary/5 to-white">
            {/* Hero Section */}
            <section className="relative pt-20 pb-16 md:pt-32 md:pb-24 overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
                    <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
                </div>

                <div className="container px-4 mx-auto relative z-10">
                    <div className="flex flex-wrap items-center gap-8 lg:gap-6">
                        <div className="w-full lg:w-[48%] lg:pl-8 lg:pr-4">
                            <div>
                                <div className="inline-flex items-center px-4 py-2 mb-6 rounded-full bg-gradient-to-r from-primary/10 to-purple-500/10 border border-primary/20">
                                    <span className="text-xs font-bold uppercase tracking-wider text-primary">🎓 New</span>
                                    <span className="mx-2 h-4 w-px bg-primary/20" />
                                    <span className="text-xs font-medium">Join 10,000+ Students Learning Live</span>
                                </div>

                                <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-foreground mb-6 leading-tight">
                                    Learn Live from{' '}
                                    <span className="bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                                        Expert Tutors
                                    </span>
                                </h1>

                                <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
                                    Master new skills with personalized 1-on-1 sessions. Connect with verified tutors,
                                    learn at your pace, and achieve your goals faster.
                                </p>

                                <div className="flex flex-col sm:flex-row gap-4 mb-10">
                                    <Button
                                        size="lg"
                                        onClick={() => navigate('/find-tutors')}
                                        className="rounded-full px-8 py-6 text-lg font-bold shadow-xl shadow-primary/30 hover:shadow-2xl hover:shadow-primary/40 transition-all"
                                    >
                                        Find Tutors <LucideArrowRight className="ml-2 w-5 h-5" />
                                    </Button>
                                    <Button
                                        variant="outline"
                                        size="lg"
                                        onClick={() => navigate('/register')}
                                        className="rounded-full px-8 py-6 text-lg font-bold border-2"
                                    >
                                        Become a Tutor
                                    </Button>
                                </div>

                                {/* Trust Indicators */}
                                <div className="flex flex-wrap items-center gap-6 text-sm">
                                    <div className="flex items-center gap-2">
                                        <div className="flex -space-x-2">
                                            {[1, 2, 3, 4].map((i) => (
                                                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-primary to-purple-600" />
                                            ))}
                                        </div>
                                        <span className="font-semibold">10K+ Active Users</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <div className="flex">
                                            {[1, 2, 3, 4, 5].map((i) => (
                                                <LucideStar key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                            ))}
                                        </div>
                                        <span className="font-semibold">4.9/5 Rating</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="w-full lg:w-[48%]">
                            <div className="relative">
                                <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                                    <img
                                        src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200"
                                        alt="Students collaboration"
                                        className="w-full h-auto"
                                        loading="eager"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                                </div>

                                {/* Floating Stats */}
                                <div className="absolute -bottom-6 -left-6 z-20 bg-white rounded-2xl p-6 shadow-2xl border-2 border-primary/10">
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-green-400 to-green-600 flex items-center justify-center">
                                            <LucideShield className="w-7 h-7 text-white" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold">100% Secure</p>
                                            <p className="text-xs text-muted-foreground">Verified Tutors</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="absolute -top-6 -right-6 z-20 bg-white rounded-2xl p-6 shadow-2xl border-2 border-primary/10">
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center">
                                            <LucideUsers className="w-7 h-7 text-white" />
                                        </div>
                                        <div>
                                            <p className="text-2xl font-bold">500+</p>
                                            <p className="text-xs text-muted-foreground">Expert Tutors</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-gradient-to-b from-muted/30 to-white">
                <div className="container px-4 mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            Why Choose <span className="text-primary">LiveExpert.AI</span>
                        </h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Experience the future of online learning with our cutting-edge platform
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <FeatureCard
                            icon={<LucideVideo className="w-7 h-7" />}
                            title="Live Sessions"
                            description="Real-time video sessions with screen sharing and interactive whiteboard"
                            color="from-blue-500 to-blue-600"
                        />
                        <FeatureCard
                            icon={<LucideBookOpen className="w-7 h-7" />}
                            title="Structured Courses"
                            description="Follow comprehensive course curricula designed by experts"
                            color="from-purple-500 to-purple-600"
                        />
                        <FeatureCard
                            icon={<LucideAward className="w-7 h-7" />}
                            title="Certifications"
                            description="Earn verified certificates upon course completion"
                            color="from-green-500 to-green-600"
                        />
                        <FeatureCard
                            icon={<LucideGlobe className="w-7 h-7" />}
                            title="Global Access"
                            description="Learn from tutors worldwide, anytime, anywhere"
                            color="from-orange-500 to-orange-600"
                        />
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section id="how-it-works" className="py-20 bg-white">
                <div className="container px-4 mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Get started in just 3 simple steps
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        <StepCard
                            number="1"
                            title="Create Account"
                            description="Sign up in minutes and complete your profile with your learning goals"
                            icon={<LucideUsers className="w-8 h-8" />}
                        />
                        <StepCard
                            number="2"
                            title="Find Your Tutor"
                            description="Browse verified tutors, check reviews, and book your first session"
                            icon={<LucideBookOpen className="w-8 h-8" />}
                        />
                        <StepCard
                            number="3"
                            title="Start Learning"
                            description="Join live sessions, track progress, and achieve your goals"
                            icon={<LucideAward className="w-8 h-8" />}
                        />
                    </div>
                </div>
            </section>

            {/* Courses Section */}
            <section id="courses" className="py-20 bg-gradient-to-b from-muted/30 to-white">
                <div className="container px-4 mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Popular Courses</h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Explore our most sought-after courses
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <CourseCard
                            title="Web Development Bootcamp"
                            tutor="Sarah Johnson"
                            rating={4.9}
                            students={1250}
                            price={500}
                            image="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600"
                        />
                        <CourseCard
                            title="UI/UX Design Masterclass"
                            tutor="Mike Chen"
                            rating={4.8}
                            students={890}
                            price={450}
                            image="https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=600"
                        />
                        <CourseCard
                            title="Data Science Fundamentals"
                            tutor="Dr. Emily Brown"
                            rating={5.0}
                            students={2100}
                            price={600}
                            image="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600"
                        />
                    </div>

                    <div className="text-center mt-12">
                        <Button
                            size="lg"
                            onClick={() => navigate('/find-tutors')}
                            className="rounded-full px-8"
                        >
                            View All Courses <LucideArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-20 bg-white">
                <div className="container px-4 mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">What Students Say</h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Hear from our community of learners
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <TestimonialCard
                            quote="LiveExpert.AI transformed my career! The tutors are incredibly knowledgeable and the platform is so easy to use."
                            author="Alex Kumar"
                            role="Software Engineer"
                            avatar="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200"
                        />
                        <TestimonialCard
                            quote="I love the flexibility of scheduling sessions. The quality of teaching is outstanding and worth every credit."
                            author="Maria Garcia"
                            role="Product Designer"
                            avatar="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200"
                        />
                        <TestimonialCard
                            quote="The best investment in my education. I went from beginner to landing my dream job in just 6 months!"
                            author="James Wilson"
                            role="Data Analyst"
                            avatar="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200"
                        />
                    </div>
                </div>
            </section>

            {/* About Us Section */}
            <section id="about" className="py-20 bg-gradient-to-b from-muted/30 to-white">
                <div className="container px-4 mx-auto">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl md:text-5xl font-bold mb-4">About LiveExpert.AI</h2>
                            <p className="text-lg text-muted-foreground">
                                Empowering learners worldwide with personalized education
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                            <div>
                                <img
                                    src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800"
                                    alt="Team collaboration"
                                    className="rounded-3xl shadow-2xl"
                                />
                            </div>
                            <div className="space-y-6">
                                <p className="text-lg leading-relaxed">
                                    Founded in 2024, LiveExpert.AI is revolutionizing online education by connecting
                                    passionate learners with expert tutors from around the globe.
                                </p>
                                <p className="text-lg leading-relaxed">
                                    Our mission is to make quality education accessible to everyone, regardless of
                                    location or background. We believe in the power of personalized learning and
                                    real-time interaction.
                                </p>
                                <div className="grid grid-cols-2 gap-6 pt-6">
                                    <div>
                                        <p className="text-4xl font-bold text-primary mb-2">10K+</p>
                                        <p className="text-sm text-muted-foreground">Active Students</p>
                                    </div>
                                    <div>
                                        <p className="text-4xl font-bold text-primary mb-2">500+</p>
                                        <p className="text-sm text-muted-foreground">Expert Tutors</p>
                                    </div>
                                    <div>
                                        <p className="text-4xl font-bold text-primary mb-2">50K+</p>
                                        <p className="text-sm text-muted-foreground">Sessions Completed</p>
                                    </div>
                                    <div>
                                        <p className="text-4xl font-bold text-primary mb-2">95%</p>
                                        <p className="text-sm text-muted-foreground">Satisfaction Rate</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-20 bg-white">
                <div className="container px-4 mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h2>
                        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                            Everything you need to know about LiveExpert.AI
                        </p>
                    </div>

                    <div className="max-w-3xl mx-auto space-y-4">
                        <FAQItem
                            question="How does the credit system work?"
                            answer="Credits are our platform currency. You can purchase credits and use them to book sessions with tutors. 1 credit = ₹0.10. Different tutors charge different amounts based on their expertise."
                            isOpen={openFaq === 0}
                            onClick={() => setOpenFaq(openFaq === 0 ? null : 0)}
                        />
                        <FAQItem
                            question="Can I get a refund if I cancel a session?"
                            answer="Yes! If you cancel at least 24 hours before the session, you'll receive a full refund of your credits. Cancellations within 24 hours are subject to our cancellation policy."
                            isOpen={openFaq === 1}
                            onClick={() => setOpenFaq(openFaq === 1 ? null : 1)}
                        />
                        <FAQItem
                            question="How are tutors verified?"
                            answer="All tutors go through a rigorous verification process including identity verification, credential checks, and trial sessions. We ensure only qualified professionals join our platform."
                            isOpen={openFaq === 2}
                            onClick={() => setOpenFaq(openFaq === 2 ? null : 2)}
                        />
                        <FAQItem
                            question="What if I'm not satisfied with a session?"
                            answer="Your satisfaction is our priority. If you're not happy with a session, you can raise a dispute within 48 hours and our team will review it. We may issue credits or take appropriate action."
                            isOpen={openFaq === 3}
                            onClick={() => setOpenFaq(openFaq === 3 ? null : 3)}
                        />
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-primary to-purple-600 text-white">
                <div className="container px-4 mx-auto text-center">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Start Learning?</h2>
                    <p className="text-xl mb-10 max-w-2xl mx-auto opacity-90">
                        Join thousands of students already learning with LiveExpert.AI
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button
                            size="lg"
                            onClick={() => navigate('/register')}
                            className="rounded-full px-8 py-6 text-lg font-bold bg-white text-primary hover:bg-gray-100"
                        >
                            Get Started Free
                        </Button>
                        <Button
                            size="lg"
                            onClick={() => navigate('/find-tutors')}
                            className="rounded-full px-8 py-6 text-lg font-bold bg-white text-primary hover:bg-gray-100"
                        >
                            Browse Tutors
                        </Button>
                    </div>
                </div>
            </section>

            {/* Footer 
            <footer className="bg-gray-900 text-white py-12">
                <div className="container px-4 mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                        <div>
                            <h3 className="text-2xl font-bold mb-4">LiveExpert.AI</h3>
                            <p className="text-gray-400 text-sm">
                                Empowering learners worldwide with personalized education.
                            </p>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Platform</h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li><button onClick={() => navigate('/find-tutors')} className="hover:text-white">Find Tutors</button></li>
                                <li><button onClick={() => navigate('/register')} className="hover:text-white">Become a Tutor</button></li>
                                <li><button className="hover:text-white">Pricing</button></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Company</h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li><button className="hover:text-white">About Us</button></li>
                                <li><button className="hover:text-white">Careers</button></li>
                                <li><button className="hover:text-white">Contact</button></li>
                            </ul>
                        </div>
                        <div>
                            <h4 className="font-bold mb-4">Legal</h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li><button className="hover:text-white">Privacy Policy</button></li>
                                <li><button className="hover:text-white">Terms of Service</button></li>
                                <li><button className="hover:text-white">Cookie Policy</button></li>
                            </ul>
                        </div>
                    </div>
                    <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
                        <p>&copy; 2026 LiveExpert.AI. All rights reserved.</p>
                    </div>
                </div>
            </footer>*/}
        </div>
    );
};

// Feature Card Component
const FeatureCard = ({ icon, title, description, color }: any) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="p-8 rounded-3xl bg-white border-2 border-gray-100 shadow-lg hover:shadow-xl transition-all"
    >
        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${color} text-white flex items-center justify-center mb-6 shadow-lg`}>
            {icon}
        </div>
        <h3 className="text-xl font-bold mb-3">{title}</h3>
        <p className="text-muted-foreground leading-relaxed">{description}</p>
    </motion.div>
);

// Step Card Component
const StepCard = ({ number, title, description, icon }: any) => (
    <div className="relative">
        <div className="text-center">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-purple-600 text-white flex items-center justify-center text-3xl font-bold mx-auto mb-6 shadow-xl">
                {number}
            </div>
            <div className="w-16 h-16 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mx-auto mb-4">
                {icon}
            </div>
            <h3 className="text-xl font-bold mb-3">{title}</h3>
            <p className="text-muted-foreground leading-relaxed">{description}</p>
        </div>
    </div>
);

// Course Card Component
const CourseCard = ({ title, tutor, rating, students, price, image }: any) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all border-2 border-gray-100"
    >
        <div className="relative h-48 overflow-hidden">
            <img src={image} alt={title} className="w-full h-full object-cover" />
            <div className="absolute top-4 right-4 bg-white px-3 py-1 rounded-full text-sm font-bold">
                {price} Credits
            </div>
        </div>
        <div className="p-6">
            <h3 className="text-xl font-bold mb-2">{title}</h3>
            <p className="text-sm text-muted-foreground mb-4">by {tutor}</p>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                    <LucideStar className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-sm font-bold">{rating}</span>
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <LucideUsers className="w-4 h-4" />
                    <span>{students.toLocaleString()}</span>
                </div>
            </div>
        </div>
    </motion.div>
);

// Testimonial Card Component
const TestimonialCard = ({ quote, author, role, avatar }: any) => (
    <div className="bg-white p-8 rounded-3xl shadow-lg border-2 border-gray-100">
        <LucideQuote className="w-10 h-10 text-primary/20 mb-4" />
        <p className="text-muted-foreground mb-6 leading-relaxed">{quote}</p>
        <div className="flex items-center gap-4">
            <img src={avatar} alt={author} className="w-12 h-12 rounded-full" />
            <div>
                <p className="font-bold">{author}</p>
                <p className="text-sm text-muted-foreground">{role}</p>
            </div>
        </div>
    </div>
);

// FAQ Item Component
const FAQItem = ({ question, answer, isOpen, onClick }: any) => (
    <div className="bg-white rounded-2xl border-2 border-gray-100 overflow-hidden">
        <button
            onClick={onClick}
            className="w-full p-6 flex items-center justify-between hover:bg-gray-50 transition-colors"
        >
            <span className="font-bold text-left">{question}</span>
            <LucideChevronDown
                className={`w-5 h-5 transition-transform ${isOpen ? 'rotate-180' : ''}`}
            />
        </button>
        {isOpen && (
            <div className="px-6 pb-6">
                <p className="text-muted-foreground leading-relaxed">{answer}</p>
            </div>
        )}
    </div>
);

export default Landing;
