import React from 'react';
import { motion } from 'framer-motion';
import { LucideSearch, LucideFilter, LucideStar, LucideClock, LucideMapPin, LucideChevronDown } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useNavigate } from 'react-router-dom';

import { api } from '@/utils/api';

const FindTutor = () => {
    const [tutors, setTutors] = React.useState<any[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [search, setSearch] = React.useState('');

    const fetchTutors = async (searchTerm = '') => {
        setLoading(true);
        try {
            const res = await api.get(`/tutors?page=1&pageSize=10&search=${searchTerm}`);
            if (res.data?.data?.items) {
                const mapped = res.data.data.items.map((t: any) => ({
                    id: t.id,
                    name: t.fullName,
                    specialty: t.subjects?.[0] || 'Tutor',
                    rating: t.averageRating,
                    reviews: t.totalReviews,
                    price: t.hourlyRate,
                    experience: t.experience || 'Experienced',
                    image: t.profileImageUrl || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
                    tags: t.subjects || []
                }));
                setTutors(mapped);
            }
        } catch (err) {
            console.error("Failed to fetch tutors", err);
        } finally {
            setLoading(false);
        }
    };

    React.useEffect(() => {
        fetchTutors();
    }, []);

    const handleSearch = () => {
        fetchTutors(search);
    };
    return (
        <div className="bg-muted/30 min-h-screen pb-20">
            {/* Hero Header */}
            <div className="bg-slate-900 text-white pt-32 pb-16 px-6">
                <div className="container mx-auto max-w-6xl">
                    <h1 className="text-4xl font-bold mb-6">Find Your Perfect <span className="text-primary italic">Expert</span></h1>
                    <div className="flex flex-wrap gap-4 items-center">
                        <div className="flex-1 min-w-[300px] relative">
                            <LucideSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
                            <input
                                type="text"
                                placeholder="Search by subject, skill or tutor name..."
                                className="w-full bg-slate-800 border-none rounded-xl py-4 pl-12 pr-4 text-white focus:ring-2 focus:ring-primary outline-none"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                            />
                        </div>
                        <Button size="lg" className="rounded-xl px-8 py-7 font-bold" onClick={handleSearch}>Search Now</Button>
                    </div>
                </div>
            </div>

            <div className="container mx-auto max-w-6xl px-6 -mt-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Filters Sidebar */}
                    <aside className="w-full lg:w-72 space-y-6">
                        <div className="bg-card border rounded-2xl p-6 shadow-sm">
                            <div className="flex items-center gap-2 font-bold mb-6 text-lg">
                                <LucideFilter className="w-5 h-5" /> Filters
                            </div>

                            <FilterSection title="Subject/Category">
                                <FilterOption label="Science" count={124} />
                                <FilterOption label="Maths" count={89} />
                                <FilterOption label="Programming" count={156} />
                                <FilterOption label="Languages" count={42} />
                            </FilterSection>

                            <FilterSection title="Price Range">
                                <div className="space-y-4">
                                    <div className="flex justify-between text-xs text-muted-foreground">
                                        <span>₹0</span>
                                        <span>₹5000</span>
                                    </div>
                                    <input type="range" className="w-full h-1 bg-muted rounded-lg appearance-none cursor-pointer accent-primary" />
                                </div>
                            </FilterSection>

                            <FilterSection title="Availability">
                                <FilterOption label="Weekends" />
                                <FilterOption label="Evening" />
                                <FilterOption label="Morning" />
                            </FilterSection>
                        </div>
                    </aside>

                    {/* Tutor Cards List */}
                    <main className="flex-1 space-y-6 pt-12 lg:pt-0">
                        <div className="flex items-center justify-between mb-4">
                            <p className="text-muted-foreground font-medium">Showing <span className="text-foreground font-bold">124</span> results</p>
                            <div className="flex items-center gap-2 text-sm">
                                <span className="text-muted-foreground">Sort by:</span>
                                <button className="font-bold flex items-center gap-1">Top Rated <LucideChevronDown className="w-4 h-4" /></button>
                            </div>
                        </div>

                        <div className="space-y-6">
                            {loading ? (
                                <div className="text-center py-20">Loading Experts...</div>
                            ) : tutors.length > 0 ? (
                                tutors.map((tutor) => (
                                    <TutorListCard key={tutor.id} tutor={tutor} />
                                ))
                            ) : (
                                <div className="text-center py-20">No tutors found.</div>
                            )}
                        </div>

                        <div className="flex justify-center pt-8">
                            <Button variant="outline" className="rounded-xl px-10">Load More Experts</Button>
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
};

const TutorListCard = ({ tutor }: { tutor: any }) => {
    const navigate = useNavigate();
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            className="bg-card border rounded-3xl p-6 flex flex-col md:flex-row gap-8 shadow-sm hover:shadow-xl transition-all"
        >
            <div className="w-full md:w-56 shrink-0 relative">
                <img src={tutor.image} alt={tutor.name} className="w-full h-56 object-cover rounded-2xl" />
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg flex items-center gap-1 text-xs font-bold text-slate-900 border shadow-sm">
                    <LucideStar className="w-3 h-3 text-yellow-500 fill-yellow-500" /> {tutor.rating}
                </div>
            </div>

            <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                    <div>
                        <h3 className="text-2xl font-bold">{tutor.name}</h3>
                        <p className="text-primary font-semibold">{tutor.specialty}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-2xl font-black">₹{tutor.price}<span className="text-sm font-normal text-muted-foreground">/hr</span></p>
                        <p className="text-xs text-green-600 font-bold bg-green-50 px-2 py-1 rounded inline-block mt-1">Trial Available</p>
                    </div>
                </div>

                <div className="flex flex-wrap gap-4 mt-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1.5 font-medium">
                        <LucideClock className="w-4 h-4" /> {tutor.experience} experience
                    </div>
                    <div className="flex items-center gap-1.5 font-medium">
                        <LucideMapPin className="w-4 h-4" /> Based in India
                    </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-6">
                    {tutor.tags.map((tag: string) => (
                        <span key={tag} className="px-3 py-1 bg-muted rounded-full text-xs font-semibold text-slate-700 border">
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="flex flex-wrap gap-3 mt-8">
                    <Button
                        className="rounded-xl flex-1 md:flex-none px-8 font-bold"
                        onClick={() => navigate(`/tutor-profile/${tutor.id}`)}
                    >
                        Book Trial Session
                    </Button>
                    <Button
                        variant="outline"
                        className="rounded-xl flex-1 md:flex-none"
                        onClick={() => navigate(`/tutor-profile/${tutor.id}`)}
                    >
                        View Profile
                    </Button>
                </div>
            </div>
        </motion.div>
    );
};

const FilterSection = ({ title, children }: { title: string, children: React.ReactNode }) => (
    <div className="pb-6 border-b border-border/50 last:border-0 last:pb-0 pt-6 first:pt-0">
        <h4 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-4">{title}</h4>
        {children}
    </div>
);

const FilterOption = ({ label, count }: { label: string, count?: number }) => (
    <label className="flex items-center justify-between py-2 cursor-pointer group">
        <div className="flex items-center gap-3">
            <input type="checkbox" className="w-4 h-4 border-2 rounded border-muted text-primary focus:ring-primary" />
            <span className="text-sm font-semibold text-slate-600 group-hover:text-primary transition-colors">{label}</span>
        </div>
        {count !== undefined && <span className="text-xs font-bold text-muted-foreground bg-muted px-2 py-0.5 rounded-full">{count}</span>}
    </label>
);

export default FindTutor;
