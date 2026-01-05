import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    LucideSearch,
    LucidePlay,
    LucideCheckCircle2,
    LucideClock,
    LucideBookOpen,
    LucideTrophy,
    LucideDownload,
    LucideMessageSquare
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useNavigate } from 'react-router-dom';

// Mock enrolled courses
const mockEnrolledCourses = [
    {
        id: '1',
        title: 'Complete Web Development Bootcamp',
        thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
        tutor: 'Rahul Sharma',
        tutorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
        progress: 65,
        totalModules: 12,
        completedModules: 8,
        lastAccessed: '2026-01-02',
        enrolledDate: '2025-12-15',
        status: 'in-progress',
        certificateAvailable: false,
    },
    {
        id: '2',
        title: 'Advanced React & TypeScript',
        thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800',
        tutor: 'Priya Patel',
        tutorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
        progress: 100,
        totalModules: 8,
        completedModules: 8,
        lastAccessed: '2025-12-28',
        enrolledDate: '2025-11-20',
        status: 'completed',
        certificateAvailable: true,
    },
    {
        id: '3',
        title: 'UI/UX Design Fundamentals',
        thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800',
        tutor: 'Anjali Gupta',
        tutorAvatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
        progress: 25,
        totalModules: 6,
        completedModules: 2,
        lastAccessed: '2025-12-30',
        enrolledDate: '2025-12-28',
        status: 'in-progress',
        certificateAvailable: false,
    },
];

const StudentCourses = () => {
    const navigate = useNavigate();
    const [courses] = useState(mockEnrolledCourses);
    const [activeTab, setActiveTab] = useState<'all' | 'in-progress' | 'completed'>('all');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredCourses = courses.filter(course => {
        const matchesTab = activeTab === 'all' || course.status === activeTab;
        const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesTab && matchesSearch;
    });

    const inProgressCount = courses.filter(c => c.status === 'in-progress').length;
    const completedCount = courses.filter(c => c.status === 'completed').length;
    const totalProgress = courses.reduce((sum, c) => sum + c.progress, 0) / courses.length;

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">My Courses</h1>
                    <p className="text-muted-foreground mt-1 text-sm font-medium">
                        Continue your learning journey
                    </p>
                </div>
                <Button
                    onClick={() => navigate('/find-tutor')}
                    className="rounded-2xl px-6 py-6 font-bold shadow-lg shadow-primary/20"
                >
                    <LucideSearch className="w-5 h-5 mr-2" /> Browse More Courses
                </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard
                    title="Total Enrolled"
                    value={courses.length}
                    icon={<LucideBookOpen className="w-5 h-5 text-primary" />}
                    color="bg-primary/10"
                />
                <StatCard
                    title="In Progress"
                    value={inProgressCount}
                    icon={<LucidePlay className="w-5 h-5 text-blue-600" />}
                    color="bg-blue-100"
                />
                <StatCard
                    title="Completed"
                    value={completedCount}
                    icon={<LucideCheckCircle2 className="w-5 h-5 text-green-600" />}
                    color="bg-green-100"
                />
                <StatCard
                    title="Avg Progress"
                    value={`${Math.round(totalProgress)}%`}
                    icon={<LucideTrophy className="w-5 h-5 text-orange-600" />}
                    color="bg-orange-100"
                />
            </div>

            {/* Tabs & Search */}
            <div className="bg-card border rounded-[32px] p-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex gap-2">
                    <button
                        onClick={() => setActiveTab('all')}
                        className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'all'
                                ? 'bg-primary text-white shadow-md'
                                : 'bg-muted text-muted-foreground hover:bg-muted/80'
                            }`}
                    >
                        All Courses
                    </button>
                    <button
                        onClick={() => setActiveTab('in-progress')}
                        className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'in-progress'
                                ? 'bg-primary text-white shadow-md'
                                : 'bg-muted text-muted-foreground hover:bg-muted/80'
                            }`}
                    >
                        In Progress ({inProgressCount})
                    </button>
                    <button
                        onClick={() => setActiveTab('completed')}
                        className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'completed'
                                ? 'bg-primary text-white shadow-md'
                                : 'bg-muted text-muted-foreground hover:bg-muted/80'
                            }`}
                    >
                        Completed ({completedCount})
                    </button>
                </div>

                <div className="relative">
                    <LucideSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search courses..."
                        className="pl-10 pr-4 py-2 bg-muted/50 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 w-64"
                    />
                </div>
            </div>

            {/* Courses List */}
            <div className="space-y-4">
                {filteredCourses.map((course) => (
                    <CourseCard key={course.id} course={course} />
                ))}
            </div>

            {filteredCourses.length === 0 && (
                <div className="py-20 text-center bg-card border rounded-[40px] border-dashed">
                    <LucideBookOpen className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                    <h3 className="text-lg font-bold">No courses found</h3>
                    <p className="text-sm text-muted-foreground max-w-xs mx-auto mt-2 mb-6">
                        {activeTab === 'all'
                            ? "You haven't enrolled in any courses yet."
                            : `No ${activeTab.replace('-', ' ')} courses.`}
                    </p>
                    {activeTab === 'all' && (
                        <Button onClick={() => navigate('/find-tutor')} className="rounded-2xl">
                            <LucideSearch className="w-4 h-4 mr-2" /> Browse Courses
                        </Button>
                    )}
                </div>
            )}
        </div>
    );
};

// Stat Card Component
const StatCard = ({ title, value, icon, color }: any) => (
    <div className="bg-card border rounded-[32px] p-6 shadow-sm">
        <div className="flex items-center justify-between mb-4">
            <div className={`w-12 h-12 rounded-2xl ${color} flex items-center justify-center`}>
                {icon}
            </div>
        </div>
        <p className="text-sm text-muted-foreground font-medium">{title}</p>
        <p className="text-3xl font-black mt-1">{value}</p>
    </div>
);

// Course Card Component
const CourseCard = ({ course }: any) => {
    const navigate = useNavigate();

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card border rounded-[32px] p-6 md:p-8 hover:shadow-xl transition-all group"
        >
            <div className="flex flex-col md:flex-row gap-6">
                {/* Thumbnail */}
                <div className="relative w-full md:w-64 h-48 md:h-40 rounded-2xl overflow-hidden shrink-0">
                    <img
                        src={course.thumbnail}
                        alt={course.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    {course.status === 'completed' && (
                        <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                            <LucideCheckCircle2 className="w-3 h-3" /> Completed
                        </div>
                    )}
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col">
                    <div className="flex-1">
                        <h3 className="text-2xl font-bold mb-2">{course.title}</h3>

                        {/* Tutor Info */}
                        <div className="flex items-center gap-3 mb-4">
                            <img
                                src={course.tutorAvatar}
                                alt={course.tutor}
                                className="w-8 h-8 rounded-full"
                            />
                            <span className="text-sm text-muted-foreground font-medium">
                                by {course.tutor}
                            </span>
                        </div>

                        {/* Progress Bar */}
                        <div className="mb-4">
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-bold">Progress</span>
                                <span className="text-sm font-bold text-primary">{course.progress}%</span>
                            </div>
                            <div className="h-3 bg-muted rounded-full overflow-hidden">
                                <div
                                    className="h-full bg-gradient-to-r from-primary to-purple-600 rounded-full transition-all duration-500"
                                    style={{ width: `${course.progress}%` }}
                                />
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                            <span className="flex items-center gap-1">
                                <LucideBookOpen className="w-4 h-4" />
                                {course.completedModules}/{course.totalModules} modules
                            </span>
                            <span className="flex items-center gap-1">
                                <LucideClock className="w-4 h-4" />
                                Last accessed {new Date(course.lastAccessed).toLocaleDateString()}
                            </span>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-3 mt-6 pt-6 border-t">
                        <Button
                            onClick={() => navigate(`/courses/${course.id}`)}
                            className="rounded-2xl px-6 flex-1 md:flex-none"
                        >
                            {course.status === 'completed' ? (
                                <>
                                    <LucideCheckCircle2 className="w-4 h-4 mr-2" /> Review Course
                                </>
                            ) : (
                                <>
                                    <LucidePlay className="w-4 h-4 mr-2" /> Continue Learning
                                </>
                            )}
                        </Button>

                        {course.certificateAvailable && (
                            <Button
                                variant="outline"
                                className="rounded-2xl px-6 flex-1 md:flex-none border-green-200 text-green-600 hover:bg-green-50"
                            >
                                <LucideDownload className="w-4 h-4 mr-2" /> Download Certificate
                            </Button>
                        )}

                        <Button
                            variant="outline"
                            onClick={() => navigate(`/student/messages?tutor=${course.tutor}`)}
                            className="rounded-2xl px-6 flex-1 md:flex-none"
                        >
                            <LucideMessageSquare className="w-4 h-4 mr-2" /> Message Tutor
                        </Button>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default StudentCourses;
