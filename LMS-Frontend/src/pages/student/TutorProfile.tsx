import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LucideStar,
    LucideClock,
    LucideMapPin,
    LucideCheckCircle2,
    LucideGraduationCap,
    LucideBriefcase,
    LucidePlay,
    LucideShieldCheck,
    LucideArrowLeft,
    LucideMessageCircle,
    LucideCalendar
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import BookingModal from '@/components/student/BookingModal';
import { api } from '@/utils/api';

const TutorProfile = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [isBookingOpen, setIsBookingOpen] = React.useState(false);

    const [tutor, setTutor] = React.useState<any>(null);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        const fetchTutor = async () => {
            try {
                const res = await api.get(`/tutors/profile/${id}`);
                if (res.data?.data) {
                    const t = res.data.data;
                    setTutor({
                        id: t.id,
                        name: t.fullName,
                        avatar: t.profileImageUrl,
                        // Use a default banner if not provided
                        banner: 'https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&q=80&w=1200',
                        specialty: t.subjects?.[0] || 'Expert Tutor',
                        rating: t.averageRating,
                        reviews: t.totalReviews,
                        price: t.hourlyRate,
                        experience: t.experience || 'Experienced',
                        location: t.location || 'Online',
                        languages: ['English'], // Mock for now or add to backend
                        bio: t.bio,
                        education: [], // Backend DTO has 'Qualifications' string but UI expects array. Adapt later or split string.
                        workExperience: [],
                        subjects: t.subjects || [],
                        qualifications: t.qualifications
                    });
                }
            } catch (err) {
                console.error("Failed to fetch tutor", err);
            } finally {
                setLoading(false);
            }
        };
        fetchTutor();
    }, [id]);

    if (loading) return <div className="p-20 text-center">Loading Tutor Profile...</div>;
    if (!tutor) return <div className="p-20 text-center">Tutor not found</div>;

    return (
        <div className="bg-muted/10 min-h-screen pb-20">
            <ScrollToTop />
            {/* Banner */}
            <div className="h-64 md:h-80 w-full relative overflow-hidden">
                <img src={tutor.banner} className="w-full h-full object-cover" alt="Banner" />
                <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
                <div className="absolute top-8 left-8">
                    <Button
                        variant="ghost"
                        className="text-white hover:bg-white/20 rounded-full"
                        onClick={() => navigate(-1)}
                    >
                        <LucideArrowLeft className="w-5 h-5 mr-2" /> Back to Search
                    </Button>
                </div>
            </div>

            <div className="container mx-auto max-w-6xl px-6">
                <div className="flex flex-col lg:flex-row gap-8 -mt-24 relative z-10">

                    {/* Main Profile Info */}
                    <div className="flex-1 space-y-8">
                        <div className="bg-card border rounded-[32px] p-8 md:p-10 shadow-xl shadow-slate-200/50">
                            <div className="flex flex-col md:flex-row gap-8 items-start">
                                <div className="relative shrink-0">
                                    <img src={tutor.avatar} className="w-32 h-32 md:w-40 md:h-40 rounded-3xl object-cover border-4 border-white shadow-lg" alt={tutor.name} />
                                    <div className="absolute -bottom-2 -right-2 bg-green-500 text-white p-1.5 rounded-xl border-4 border-white">
                                        <LucideShieldCheck className="w-5 h-5" />
                                    </div>
                                </div>
                                <div className="flex-1">
                                    <div className="flex flex-wrap items-center gap-3 mb-2">
                                        <h1 className="text-3xl font-black">{tutor.name}</h1>
                                        <div className="flex items-center gap-1 bg-yellow-400/10 text-yellow-700 px-3 py-1 rounded-full text-sm font-bold border border-yellow-400/20">
                                            <LucideStar className="w-4 h-4 fill-yellow-500 text-yellow-500" /> {tutor.rating} ({tutor.reviews} reviews)
                                        </div>
                                    </div>
                                    <p className="text-primary text-lg font-bold mb-4">{tutor.specialty}</p>

                                    <div className="flex flex-wrap gap-6 text-sm text-muted-foreground font-medium">
                                        <span className="flex items-center gap-2"><LucideClock className="w-4 h-4" /> {tutor.experience} Experience</span>
                                        <span className="flex items-center gap-2"><LucideMapPin className="w-4 h-4" /> {tutor.location}</span>
                                        <span className="flex items-center gap-2"><LucideCheckCircle2 className="w-4 h-4 text-green-500" /> ID Verified</span>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mt-6">
                                        {tutor.subjects.map((s: any) => (
                                            <span key={s.id} className="px-4 py-1.5 bg-muted/50 rounded-xl text-xs font-bold border">{s.name}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="mt-12 space-y-6">
                                <h3 className="text-xl font-bold">About Me</h3>
                                <p className="text-muted-foreground leading-relaxed text-lg italic">
                                    "{tutor.bio}"
                                </p>
                            </div>
                        </div>

                        {/* Experience & Education */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="bg-card border rounded-[32px] p-8 shadow-sm">
                                <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                                    <LucideGraduationCap className="w-6 h-6 text-primary" /> Education
                                </h3>
                                <div className="space-y-6">
                                    {tutor.education.map((ed: any, i: number) => (
                                        <div key={i} className="relative pl-6 before:absolute before:left-0 before:top-2 before:bottom-0 before:w-0.5 before:bg-muted">
                                            <p className="font-bold text-lg">{ed.degree}</p>
                                            <p className="text-muted-foreground text-sm font-medium">{ed.university}, {ed.year}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-card border rounded-[32px] p-8 shadow-sm">
                                <h3 className="text-xl font-bold mb-6 flex items-center gap-3">
                                    <LucideBriefcase className="w-6 h-6 text-primary" /> Experience
                                </h3>
                                <div className="space-y-6">
                                    {tutor.workExperience.map((exp: any, i: number) => (
                                        <div key={i} className="relative pl-6 before:absolute before:left-0 before:top-2 before:bottom-0 before:w-0.5 before:bg-muted">
                                            <p className="font-bold text-lg">{exp.role}</p>
                                            <p className="text-muted-foreground text-sm font-medium">{exp.company} • {exp.duration}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Introduction Video */}
                        <div className="bg-card border rounded-[32px] p-10 shadow-sm relative overflow-hidden group">
                            <div className="absolute inset-0 bg-slate-900 opacity-0 group-hover:opacity-5 transition-opacity" />
                            <h3 className="text-xl font-bold mb-6">Introduction Video</h3>
                            <div className="aspect-video bg-slate-100 rounded-3xl flex items-center justify-center relative border overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200"
                                    className="absolute inset-0 w-full h-full object-cover opacity-50"
                                    alt="Video Preview"
                                />
                                <Button className="rounded-full w-20 h-20 p-0 shadow-2xl relative z-10">
                                    <LucidePlay className="w-8 h-8 fill-white" />
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Booking Sidebar */}
                    <aside className="w-full lg:w-96 space-y-6">
                        <div className="bg-card border rounded-[32px] p-8 shadow-2xl shadow-primary/5 sticky top-24 border-primary/20 bg-primary/5 backdrop-blur-sm">
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Rate</span>
                                <div className="text-right">
                                    <span className="text-4xl font-black">₹{tutor.price}</span>
                                    <span className="text-muted-foreground font-bold">/hr</span>
                                </div>
                            </div>

                            <div className="space-y-4 mb-8">
                                <div className="bg-white/80 border p-4 rounded-2xl flex items-center justify-between">
                                    <span className="text-sm font-bold">Free Trial</span>
                                    <span className="text-xs font-black bg-green-500 text-white px-2 py-1 rounded-lg">AVAILABLE</span>
                                </div>
                                <div className="text-xs text-muted-foreground font-medium text-center italic">
                                    Book a 15-minute introductory session for free to see if the tutor is a right fit for you.
                                </div>
                            </div>

                            <div className="space-y-3">
                                <Button
                                    onClick={() => setIsBookingOpen(true)}
                                    className="w-full py-7 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20"
                                >
                                    <LucideCalendar className="w-5 h-5 mr-2" /> Book Full Session
                                </Button>
                                <Button
                                    variant="outline"
                                    onClick={() => setIsBookingOpen(true)}
                                    className="w-full py-7 rounded-2xl font-bold text-lg bg-white border-primary/20 text-primary"
                                >
                                    Book Free Trial
                                </Button>
                                <Button variant="ghost" className="w-full font-bold text-muted-foreground flex items-center justify-center gap-2 h-14">
                                    <LucideMessageCircle className="w-5 h-5" /> Chat with Rahul
                                </Button>
                            </div>

                            <div className="mt-8 pt-8 border-t border-primary/10">
                                <div className="flex gap-4 items-center mb-6">
                                    <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                                        <LucideCheckCircle2 className="w-6 h-6 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-bold leading-tight line-clamp-1">Expert Satisfaction</p>
                                        <p className="text-[10px] text-muted-foreground uppercase font-black">100% Guaranteed</p>
                                    </div>
                                </div>
                                <p className="text-[11px] text-muted-foreground leading-relaxed italic">
                                    Not satisfied with your first session? Let us know and we'll credit your account for a session with another expert.
                                </p>
                            </div>
                        </div>

                        <div className="bg-slate-900 text-white rounded-[32px] p-8">
                            <h4 className="font-bold text-lg mb-4">Availability</h4>
                            <div className="space-y-3">
                                {['Mon - Fri', 'Sat', 'Sun'].map((day, i) => (
                                    <div key={day} className="flex justify-between text-sm">
                                        <span className="text-slate-400">{day}</span>
                                        <span className="font-bold">{i === 1 ? '10:00 AM - 02:00 PM' : i === 2 ? 'Off' : '10:00 AM - 08:00 PM'}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>

            <AnimatePresence>
                {isBookingOpen && (
                    <BookingModal
                        isOpen={isBookingOpen}
                        onClose={() => setIsBookingOpen(false)}
                        tutor={tutor}
                        subjectId={tutor.subjects?.[0]?.id || '00000000-0000-0000-0000-000000000000'}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

// Simple ScrollToTop component for the page
const ScrollToTop = () => {
    React.useEffect(() => {
        window.scrollTo(0, 0);
    }, []);
    return null;
};

export default TutorProfile;
