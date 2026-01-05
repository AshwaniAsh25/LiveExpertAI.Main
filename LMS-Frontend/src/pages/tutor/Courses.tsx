import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    LucidePlus,
    LucideSearch,
    LucideFilter,
    LucideEdit,
    LucideTrash2,
    LucideEye,
    LucideUsers,
    LucideBookOpen,
    LucideMoreVertical,
    LucideClock,
    LucideBarChart
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';

// Mock courses data
const mockCourses = [
    {
        id: '1',
        title: 'Complete Web Development Bootcamp',
        thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
        subject: 'Programming',
        level: 'Beginner',
        status: 'published',
        enrolledStudents: 45,
        totalModules: 12,
        credits: 500,
        rating: 4.8,
        reviews: 23,
        createdAt: '2025-12-15',
    },
    {
        id: '2',
        title: 'Advanced React & TypeScript',
        thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800',
        subject: 'Programming',
        level: 'Advanced',
        status: 'published',
        enrolledStudents: 28,
        totalModules: 8,
        credits: 400,
        rating: 4.9,
        reviews: 15,
        createdAt: '2025-11-20',
    },
    {
        id: '3',
        title: 'UI/UX Design Fundamentals',
        thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800',
        subject: 'Design',
        level: 'Intermediate',
        status: 'draft',
        enrolledStudents: 0,
        totalModules: 6,
        credits: 300,
        rating: 0,
        reviews: 0,
        createdAt: '2026-01-01',
    },
];

const TutorCourses = () => {
    const navigate = useNavigate();
    const [courses, setCourses] = useState(mockCourses);
    const [filter, setFilter] = useState<'all' | 'published' | 'draft'>('all');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredCourses = courses.filter(course => {
        const matchesFilter = filter === 'all' || course.status === filter;
        const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    const totalStudents = courses.reduce((sum, c) => sum + c.enrolledStudents, 0);
    const publishedCount = courses.filter(c => c.status === 'published').length;
    const draftCount = courses.filter(c => c.status === 'draft').length;

    const deleteCourse = (id: string) => {
        if (window.confirm('Are you sure you want to delete this course?')) {
            setCourses(courses.filter(c => c.id !== id));
            toast.success('Course deleted');
        }
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">My Courses</h1>
                    <p className="text-muted-foreground mt-1 text-sm font-medium">
                        Manage and track your course offerings
                    </p>
                </div>
                <Button
                    onClick={() => navigate('/tutor/courses/create')}
                    className="rounded-2xl px-6 py-6 font-bold shadow-lg shadow-primary/20"
                >
                    <LucidePlus className="w-5 h-5 mr-2" /> Create New Course
                </Button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <StatCard
                    title="Total Courses"
                    value={courses.length}
                    icon={<LucideBookOpen className="w-5 h-5 text-primary" />}
                    color="bg-primary/10"
                />
                <StatCard
                    title="Published"
                    value={publishedCount}
                    icon={<LucideEye className="w-5 h-5 text-green-600" />}
                    color="bg-green-100"
                />
                <StatCard
                    title="Total Students"
                    value={totalStudents}
                    icon={<LucideUsers className="w-5 h-5 text-blue-600" />}
                    color="bg-blue-100"
                />
                <StatCard
                    title="Drafts"
                    value={draftCount}
                    icon={<LucideEdit className="w-5 h-5 text-orange-600" />}
                    color="bg-orange-100"
                />
            </div>

            {/* Filters & Search */}
            <div className="bg-card border rounded-[32px] p-6 flex flex-wrap items-center justify-between gap-4">
                <div className="flex gap-2">
                    <button
                        onClick={() => setFilter('all')}
                        className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${filter === 'all'
                            ? 'bg-primary text-white shadow-md'
                            : 'bg-muted text-muted-foreground hover:bg-muted/80'
                            }`}
                    >
                        All ({courses.length})
                    </button>
                    <button
                        onClick={() => setFilter('published')}
                        className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${filter === 'published'
                            ? 'bg-primary text-white shadow-md'
                            : 'bg-muted text-muted-foreground hover:bg-muted/80'
                            }`}
                    >
                        Published ({publishedCount})
                    </button>
                    <button
                        onClick={() => setFilter('draft')}
                        className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${filter === 'draft'
                            ? 'bg-primary text-white shadow-md'
                            : 'bg-muted text-muted-foreground hover:bg-muted/80'
                            }`}
                    >
                        Drafts ({draftCount})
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

            {/* Courses Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCourses.map((course) => (
                    <CourseCard
                        key={course.id}
                        course={course}
                        onEdit={() => navigate(`/tutor/courses/${course.id}/edit`)}
                        onDelete={() => deleteCourse(course.id)}
                        onView={() => navigate(`/courses/${course.id}`)}
                    />
                ))}
            </div>

            {filteredCourses.length === 0 && (
                <div className="py-20 text-center bg-card border rounded-[40px] border-dashed">
                    <LucideBookOpen className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                    <h3 className="text-lg font-bold">No courses found</h3>
                    <p className="text-sm text-muted-foreground max-w-xs mx-auto mt-2 mb-6">
                        {filter === 'all'
                            ? "You haven't created any courses yet."
                            : `No ${filter} courses found.`}
                    </p>
                    {filter === 'all' && (
                        <Button onClick={() => navigate('/tutor/courses/create')} className="rounded-2xl">
                            <LucidePlus className="w-4 h-4 mr-2" /> Create Your First Course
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
const CourseCard = ({ course, onEdit, onDelete, onView }: any) => {
    const navigate = useNavigate();
    const [showMenu, setShowMenu] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card border rounded-[32px] overflow-hidden shadow-sm hover:shadow-xl transition-all group"
        >
            {/* Thumbnail */}
            <div className="relative h-48 overflow-hidden">
                <img
                    src={course.thumbnail}
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4 flex gap-2">
                    <span
                        className={`px-3 py-1 rounded-full text-xs font-bold ${course.status === 'published'
                            ? 'bg-green-500 text-white'
                            : 'bg-orange-500 text-white'
                            }`}
                    >
                        {course.status === 'published' ? 'Published' : 'Draft'}
                    </span>
                </div>
                {course.status === 'published' && course.rating > 0 && (
                    <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-bold flex items-center gap-1">
                        ⭐ {course.rating} ({course.reviews})
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                    <h3 className="font-bold text-lg line-clamp-2 flex-1">{course.title}</h3>
                    <div className="relative">
                        <button
                            onClick={() => setShowMenu(!showMenu)}
                            className="p-2 hover:bg-muted rounded-xl transition-colors"
                        >
                            <LucideMoreVertical className="w-4 h-4" />
                        </button>
                        {showMenu && (
                            <>
                                <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)} />
                                <div className="absolute right-0 top-full mt-2 bg-white border rounded-2xl shadow-xl z-20 py-2 w-48">
                                    <button
                                        onClick={() => { onView(); setShowMenu(false); }}
                                        className="w-full px-4 py-2 text-left text-sm hover:bg-muted flex items-center gap-2"
                                    >
                                        <LucideEye className="w-4 h-4" /> View Course
                                    </button>
                                    <button
                                        onClick={() => { onEdit(); setShowMenu(false); }}
                                        className="w-full px-4 py-2 text-left text-sm hover:bg-muted flex items-center gap-2"
                                    >
                                        <LucideEdit className="w-4 h-4" /> Edit Course
                                    </button>
                                    <button
                                        onClick={() => navigate(`/tutor/courses/${course.id}/analytics`)}
                                        className="w-full px-4 py-2 text-left text-sm hover:bg-muted flex items-center gap-2"
                                    >
                                        <LucideBarChart className="w-4 h-4" /> Analytics
                                    </button>
                                    <div className="border-t my-2" />
                                    <button
                                        onClick={() => { onDelete(); setShowMenu(false); }}
                                        className="w-full px-4 py-2 text-left text-sm hover:bg-red-50 text-red-600 flex items-center gap-2"
                                    >
                                        <LucideTrash2 className="w-4 h-4" /> Delete
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">
                        {course.subject}
                    </span>
                    <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs font-bold rounded-full">
                        {course.level}
                    </span>
                </div>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t">
                    <div>
                        <p className="text-xs text-muted-foreground mb-1">Students</p>
                        <p className="text-lg font-bold">{course.enrolledStudents}</p>
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground mb-1">Modules</p>
                        <p className="text-lg font-bold">{course.totalModules}</p>
                    </div>
                    <div>
                        <p className="text-xs text-muted-foreground mb-1">Credits</p>
                        <p className="text-lg font-bold">{course.credits}</p>
                    </div>
                </div>

                <div className="mt-4 pt-4 border-t flex items-center justify-between text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                        <LucideClock className="w-3 h-3" />
                        Created {new Date(course.createdAt).toLocaleDateString()}
                    </span>
                </div>
            </div>
        </motion.div>
    );
};

export default TutorCourses;
