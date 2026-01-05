import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LucideArrowLeft,
    LucidePlay,
    LucideCheckCircle2,
    LucideClock,
    LucideUsers,
    LucideBookOpen,
    LucideStar,
    LucideDownload,
    LucideMessageSquare,
    LucideShare2,
    LucideFileText,
    LucideVideo,
    LucideLink
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-hot-toast';

// Mock course data
const mockCourse = {
    id: '1',
    title: 'Complete Web Development Bootcamp',
    description: 'Learn web development from scratch with hands-on projects. Master HTML, CSS, JavaScript, React, and Node.js to build modern web applications.',
    thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=1200',
    tutor: {
        name: 'Rahul Sharma',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
        rating: 4.8,
        totalStudents: 1250,
    },
    subject: 'Programming',
    level: 'Beginner',
    credits: 500,
    totalModules: 12,
    totalDuration: '24 hours',
    enrolledStudents: 45,
    maxStudents: 50,
    rating: 4.8,
    totalReviews: 156,
    progress: 65,
    completedModules: 8,
    certificateEnabled: true,
    modules: [
        {
            id: 'm1',
            title: 'Introduction to Web Development',
            description: 'Get started with the basics of web development',
            duration: '2 hours',
            completed: true,
            topics: ['HTML Basics', 'CSS Fundamentals', 'Dev Tools'],
            materials: [
                { type: 'video', title: 'Introduction Video', url: '#' },
                { type: 'pdf', title: 'Course Notes', url: '#' },
            ],
        },
        {
            id: 'm2',
            title: 'Advanced CSS & Responsive Design',
            description: 'Master modern CSS techniques and responsive layouts',
            duration: '3 hours',
            completed: true,
            topics: ['Flexbox', 'Grid', 'Media Queries', 'Animations'],
            materials: [
                { type: 'video', title: 'CSS Grid Tutorial', url: '#' },
                { type: 'link', title: 'CSS Resources', url: '#' },
            ],
        },
        {
            id: 'm3',
            title: 'JavaScript Fundamentals',
            description: 'Learn the core concepts of JavaScript programming',
            duration: '4 hours',
            completed: false,
            topics: ['Variables', 'Functions', 'Objects', 'Arrays', 'DOM'],
            materials: [
                { type: 'video', title: 'JS Basics', url: '#' },
                { type: 'pdf', title: 'JS Cheat Sheet', url: '#' },
            ],
        },
    ],
    prerequisites: 'Basic computer knowledge',
    whatYouWillLearn: [
        'Build responsive websites from scratch',
        'Master HTML, CSS, and JavaScript',
        'Create modern web applications with React',
        'Understand backend development with Node.js',
        'Deploy applications to production',
    ],
};

const CourseDetails = () => {
    const navigate = useNavigate();
    const { courseId } = useParams();
    const [course] = useState(mockCourse);
    const [expandedModule, setExpandedModule] = useState<string | null>(null);

    const handleEnroll = () => {
        toast.success('Enrollment successful!');
        navigate('/student/courses');
    };

    const handleContinueLearning = () => {
        const nextModule = course.modules.find(m => !m.completed);
        if (nextModule) {
            toast.success(`Starting: ${nextModule.title}`);
            // Navigate to module content
        }
    };

    const toggleModule = (moduleId: string) => {
        setExpandedModule(expandedModule === moduleId ? null : moduleId);
    };

    const isEnrolled = course.progress > 0;

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            {/* Back Button */}
            <button
                onClick={() => navigate(-1)}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
                <LucideArrowLeft className="w-5 h-5" />
                <span className="font-medium">Back</span>
            </button>

            {/* Hero Section */}
            <div className="bg-card border rounded-[40px] overflow-hidden shadow-lg">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Thumbnail */}
                    <div className="relative h-80 lg:h-auto">
                        <img
                            src={course.thumbnail}
                            alt={course.title}
                            className="w-full h-full object-cover"
                        />
                        {isEnrolled && (
                            <div className="absolute top-6 left-6 bg-green-500 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2">
                                <LucideCheckCircle2 className="w-4 h-4" />
                                Enrolled
                            </div>
                        )}
                    </div>

                    {/* Course Info */}
                    <div className="p-8 lg:p-12 flex flex-col justify-center">
                        <div className="flex flex-wrap gap-2 mb-4">
                            <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">
                                {course.subject}
                            </span>
                            <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs font-bold rounded-full">
                                {course.level}
                            </span>
                        </div>

                        <h1 className="text-4xl font-bold mb-4">{course.title}</h1>
                        <p className="text-muted-foreground mb-6">{course.description}</p>

                        {/* Tutor Info */}
                        <div className="flex items-center gap-4 mb-6 pb-6 border-b">
                            <img
                                src={course.tutor.avatar}
                                alt={course.tutor.name}
                                className="w-12 h-12 rounded-full"
                            />
                            <div>
                                <p className="font-bold">{course.tutor.name}</p>
                                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                    <span className="flex items-center gap-1">
                                        <LucideStar className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                        {course.tutor.rating}
                                    </span>
                                    <span>•</span>
                                    <span>{course.tutor.totalStudents} students</span>
                                </div>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-4 mb-6">
                            <div>
                                <p className="text-xs text-muted-foreground mb-1">Modules</p>
                                <p className="text-2xl font-bold">{course.totalModules}</p>
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground mb-1">Duration</p>
                                <p className="text-2xl font-bold">{course.totalDuration}</p>
                            </div>
                            <div>
                                <p className="text-xs text-muted-foreground mb-1">Students</p>
                                <p className="text-2xl font-bold">{course.enrolledStudents}</p>
                            </div>
                        </div>

                        {/* Progress (if enrolled) */}
                        {isEnrolled && (
                            <div className="mb-6">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-sm font-bold">Your Progress</span>
                                    <span className="text-sm font-bold text-primary">{course.progress}%</span>
                                </div>
                                <div className="h-3 bg-muted rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-primary to-purple-600 rounded-full transition-all duration-500"
                                        style={{ width: `${course.progress}%` }}
                                    />
                                </div>
                                <p className="text-xs text-muted-foreground mt-2">
                                    {course.completedModules} of {course.totalModules} modules completed
                                </p>
                            </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex flex-wrap gap-3">
                            {isEnrolled ? (
                                <>
                                    <Button
                                        onClick={handleContinueLearning}
                                        className="flex-1 rounded-2xl py-6 font-bold shadow-lg shadow-primary/20"
                                    >
                                        <LucidePlay className="w-5 h-5 mr-2" /> Continue Learning
                                    </Button>
                                    <Button
                                        onClick={() => navigate(`/student/messages?tutor=${course.tutor.name}`)}
                                        variant="outline"
                                        className="rounded-2xl px-6"
                                    >
                                        <LucideMessageSquare className="w-5 h-5" />
                                    </Button>
                                </>
                            ) : (
                                <>
                                    <Button
                                        onClick={handleEnroll}
                                        className="flex-1 rounded-2xl py-6 font-bold shadow-lg shadow-primary/20"
                                    >
                                        Enroll Now - {course.credits} Credits
                                    </Button>
                                    <Button
                                        variant="outline"
                                        className="rounded-2xl px-6"
                                    >
                                        <LucideShare2 className="w-5 h-5" />
                                    </Button>
                                </>
                            )}
                        </div>

                        {!isEnrolled && (
                            <p className="text-xs text-muted-foreground mt-4 text-center">
                                {course.maxStudents - course.enrolledStudents} spots remaining
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* What You'll Learn */}
            <div className="bg-card border rounded-[32px] p-8">
                <h2 className="text-2xl font-bold mb-6">What You'll Learn</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {course.whatYouWillLearn.map((item, index) => (
                        <div key={index} className="flex items-start gap-3">
                            <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center shrink-0 mt-0.5">
                                <LucideCheckCircle2 className="w-4 h-4 text-green-600" />
                            </div>
                            <p className="text-sm">{item}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Course Syllabus */}
            <div className="bg-card border rounded-[32px] p-8">
                <h2 className="text-2xl font-bold mb-6">Course Syllabus</h2>
                <div className="space-y-3">
                    {course.modules.map((module, index) => (
                        <ModuleCard
                            key={module.id}
                            module={module}
                            index={index}
                            expanded={expandedModule === module.id}
                            onToggle={() => toggleModule(module.id)}
                            isEnrolled={isEnrolled}
                        />
                    ))}
                </div>
            </div>

            {/* Prerequisites */}
            {course.prerequisites && (
                <div className="bg-card border rounded-[32px] p-8">
                    <h2 className="text-2xl font-bold mb-4">Prerequisites</h2>
                    <p className="text-muted-foreground">{course.prerequisites}</p>
                </div>
            )}

            {/* Certificate */}
            {course.certificateEnabled && (
                <div className="bg-gradient-to-r from-primary/10 to-purple-100 border border-primary/20 rounded-[32px] p-8">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center">
                            <LucideFileText className="w-8 h-8 text-primary" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold mb-1">Certificate of Completion</h3>
                            <p className="text-sm text-muted-foreground">
                                Earn a certificate upon completing all modules
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

// Module Card Component
const ModuleCard = ({ module, index, expanded, onToggle, isEnrolled }: any) => {
    return (
        <motion.div
            initial={false}
            className={`bg-muted/30 border rounded-2xl overflow-hidden transition-all ${expanded ? 'border-primary' : ''
                }`}
        >
            <button
                onClick={onToggle}
                className="w-full p-6 flex items-center gap-4 hover:bg-muted/50 transition-colors"
            >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${module.completed
                    ? 'bg-green-500 text-white'
                    : 'bg-muted text-muted-foreground'
                    }`}>
                    {module.completed ? (
                        <LucideCheckCircle2 className="w-5 h-5" />
                    ) : (
                        <span className="font-bold">{index + 1}</span>
                    )}
                </div>

                <div className="flex-1 text-left">
                    <h3 className="font-bold mb-1">{module.title}</h3>
                    <p className="text-sm text-muted-foreground">{module.description}</p>
                </div>

                <div className="flex items-center gap-4 shrink-0">
                    <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <LucideClock className="w-4 h-4" />
                        {module.duration}
                    </span>
                    <motion.div
                        animate={{ rotate: expanded ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </motion.div>
                </div>
            </button>

            <AnimatePresence>
                {expanded && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                    >
                        <div className="p-6 pt-0 border-t">
                            {/* Topics */}
                            <div className="mb-4">
                                <h4 className="text-sm font-bold mb-2">Topics Covered:</h4>
                                <div className="flex flex-wrap gap-2">
                                    {module.topics.map((topic: string, i: number) => (
                                        <span
                                            key={i}
                                            className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full"
                                        >
                                            {topic}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Materials */}
                            {isEnrolled && module.materials.length > 0 && (
                                <div>
                                    <h4 className="text-sm font-bold mb-2">Materials:</h4>
                                    <div className="space-y-2">
                                        {module.materials.map((material: any, i: number) => (
                                            <a
                                                key={i}
                                                href={material.url}
                                                className="flex items-center gap-3 p-3 bg-white border rounded-xl hover:border-primary transition-colors group"
                                            >
                                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${material.type === 'video' ? 'bg-red-100 text-red-600' :
                                                    material.type === 'pdf' ? 'bg-blue-100 text-blue-600' :
                                                        'bg-green-100 text-green-600'
                                                    }`}>
                                                    {material.type === 'video' && <LucideVideo className="w-5 h-5" />}
                                                    {material.type === 'pdf' && <LucideFileText className="w-5 h-5" />}
                                                    {material.type === 'link' && <LucideLink className="w-5 h-5" />}
                                                </div>
                                                <span className="flex-1 text-sm font-medium group-hover:text-primary transition-colors">
                                                    {material.title}
                                                </span>
                                                <LucideDownload className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Start Module Button */}
                            {isEnrolled && !module.completed && (
                                <Button className="w-full mt-4 rounded-2xl">
                                    <LucidePlay className="w-4 h-4 mr-2" /> Start Module
                                </Button>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

export default CourseDetails;
