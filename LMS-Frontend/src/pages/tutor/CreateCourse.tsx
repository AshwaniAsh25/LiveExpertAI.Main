import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LucideArrowLeft,
    LucideArrowRight,
    LucideCheck,
    LucideUpload,
    LucidePlus,
    LucideX,
    LucideGripVertical,
    LucideTrash2,
    LucideEye,
    LucideBookOpen,
    LucideVideo,
    LucideFileText,
    LucideLink
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-hot-toast';

const courseSchema = z.object({
    title: z.string().min(5, 'Title must be at least 5 characters'),
    description: z.string().min(20, 'Description must be at least 20 characters'),
    subject: z.string().min(1, 'Please select a subject'),
    level: z.string().min(1, 'Please select a level'),
    credits: z.number().min(1, 'Credits must be at least 1'),
    enrollmentLimit: z.number().min(1, 'Must allow at least 1 student'),
    prerequisites: z.string().optional(),
    certificateEnabled: z.boolean(),
});

type CourseForm = z.infer<typeof courseSchema>;

interface Module {
    id: string;
    title: string;
    description: string;
    duration: string;
    topics: string[];
}

interface Material {
    id: string;
    type: 'pdf' | 'video' | 'link';
    title: string;
    url: string;
}

const CreateCourse = () => {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(1);
    const [thumbnail, setThumbnail] = useState<string | null>(null);
    const [modules, setModules] = useState<Module[]>([]);
    const [materials, setMaterials] = useState<Material[]>([]);
    const [showModuleForm, setShowModuleForm] = useState(false);
    const [showMaterialForm, setShowMaterialForm] = useState(false);

    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<CourseForm>({
        resolver: zodResolver(courseSchema),
        defaultValues: {
            certificateEnabled: true,
            enrollmentLimit: 50,
            credits: 100,
        },
    });

    const steps = [
        { number: 1, title: 'Course Info', icon: <LucideBookOpen className="w-5 h-5" /> },
        { number: 2, title: 'Syllabus', icon: <LucideFileText className="w-5 h-5" /> },
        { number: 3, title: 'Materials', icon: <LucideUpload className="w-5 h-5" /> },
        { number: 4, title: 'Review', icon: <LucideEye className="w-5 h-5" /> },
    ];

    const handleThumbnailUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setThumbnail(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const addModule = (module: Omit<Module, 'id'>) => {
        setModules([...modules, { ...module, id: Date.now().toString() }]);
        setShowModuleForm(false);
        toast.success('Module added!');
    };

    const removeModule = (id: string) => {
        setModules(modules.filter(m => m.id !== id));
        toast.success('Module removed');
    };

    const addMaterial = (material: Omit<Material, 'id'>) => {
        setMaterials([...materials, { ...material, id: Date.now().toString() }]);
        setShowMaterialForm(false);
        toast.success('Material added!');
    };

    const removeMaterial = (id: string) => {
        setMaterials(materials.filter(m => m.id !== id));
        toast.success('Material removed');
    };

    const onSubmit = async (data: CourseForm) => {
        if (currentStep < 4) {
            setCurrentStep(currentStep + 1);
            return;
        }

        // Final submission
        try {
            // TODO: API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            toast.success('Course created successfully!');
            navigate('/tutor/courses');
        } catch (error) {
            toast.error('Failed to create course');
        }
    };

    const saveDraft = () => {
        toast.success('Draft saved!');
    };

    return (
        <div className="max-w-5xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate('/tutor/courses')}
                        className="p-2 hover:bg-muted rounded-xl transition-colors"
                    >
                        <LucideArrowLeft className="w-5 h-5" />
                    </button>
                    <div>
                        <h1 className="text-3xl font-bold">Create New Course</h1>
                        <p className="text-muted-foreground text-sm mt-1">
                            Build a comprehensive learning experience
                        </p>
                    </div>
                </div>
                <Button
                    onClick={saveDraft}
                    variant="outline"
                    className="rounded-2xl px-6"
                >
                    Save Draft
                </Button>
            </div>

            {/* Progress Steps */}
            <div className="bg-card border rounded-[32px] p-8">
                <div className="flex items-center justify-between mb-8">
                    {steps.map((step, index) => (
                        <React.Fragment key={step.number}>
                            <div className="flex flex-col items-center gap-2 flex-1">
                                <div
                                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${currentStep >= step.number
                                            ? 'bg-primary text-white shadow-lg shadow-primary/30'
                                            : 'bg-muted text-muted-foreground'
                                        }`}
                                >
                                    {currentStep > step.number ? (
                                        <LucideCheck className="w-6 h-6" />
                                    ) : (
                                        step.icon
                                    )}
                                </div>
                                <p
                                    className={`text-sm font-bold ${currentStep >= step.number ? 'text-foreground' : 'text-muted-foreground'
                                        }`}
                                >
                                    {step.title}
                                </p>
                            </div>
                            {index < steps.length - 1 && (
                                <div
                                    className={`h-1 flex-1 mx-4 rounded-full transition-all ${currentStep > step.number ? 'bg-primary' : 'bg-muted'
                                        }`}
                                />
                            )}
                        </React.Fragment>
                    ))}
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit(onSubmit)}>
                    <AnimatePresence mode="wait">
                        {currentStep === 1 && (
                            <Step1CourseInfo
                                register={register}
                                errors={errors}
                                thumbnail={thumbnail}
                                onThumbnailUpload={handleThumbnailUpload}
                            />
                        )}
                        {currentStep === 2 && (
                            <Step2Syllabus
                                modules={modules}
                                onAddModule={() => setShowModuleForm(true)}
                                onRemoveModule={removeModule}
                            />
                        )}
                        {currentStep === 3 && (
                            <Step3Materials
                                materials={materials}
                                onAddMaterial={() => setShowMaterialForm(true)}
                                onRemoveMaterial={removeMaterial}
                            />
                        )}
                        {currentStep === 4 && (
                            <Step4Review
                                formData={watch()}
                                thumbnail={thumbnail}
                                modules={modules}
                                materials={materials}
                            />
                        )}
                    </AnimatePresence>

                    {/* Navigation Buttons */}
                    <div className="flex justify-between pt-8 border-t mt-8">
                        <Button
                            type="button"
                            variant="outline"
                            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                            disabled={currentStep === 1}
                            className="rounded-2xl px-6"
                        >
                            <LucideArrowLeft className="w-4 h-4 mr-2" /> Previous
                        </Button>
                        <Button
                            type="submit"
                            className="rounded-2xl px-6"
                        >
                            {currentStep === 4 ? (
                                'Publish Course'
                            ) : (
                                <>
                                    Next <LucideArrowRight className="w-4 h-4 ml-2" />
                                </>
                            )}
                        </Button>
                    </div>
                </form>
            </div>

            {/* Modals */}
            {showModuleForm && (
                <ModuleFormModal
                    onClose={() => setShowModuleForm(false)}
                    onSave={addModule}
                />
            )}
            {showMaterialForm && (
                <MaterialFormModal
                    onClose={() => setShowMaterialForm(false)}
                    onSave={addMaterial}
                />
            )}
        </div>
    );
};

// Step 1: Course Information
const Step1CourseInfo = ({ register, errors, thumbnail, onThumbnailUpload }: any) => (
    <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-6"
    >
        {/* Thumbnail Upload */}
        <div>
            <label className="block text-sm font-bold mb-2">Course Thumbnail</label>
            <div className="flex items-center gap-6">
                <div className="w-48 h-32 rounded-2xl border-2 border-dashed border-gray-300 flex items-center justify-center overflow-hidden bg-muted/30">
                    {thumbnail ? (
                        <img src={thumbnail} alt="Thumbnail" className="w-full h-full object-cover" />
                    ) : (
                        <div className="text-center">
                            <LucideUpload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                            <p className="text-xs text-muted-foreground">Upload Image</p>
                        </div>
                    )}
                </div>
                <div>
                    <label className="cursor-pointer">
                        <input
                            type="file"
                            accept="image/*"
                            onChange={onThumbnailUpload}
                            className="hidden"
                        />
                        <Button type="button" variant="outline" className="rounded-xl" asChild>
                            <span>Choose File</span>
                        </Button>
                    </label>
                    <p className="text-xs text-muted-foreground mt-2">
                        Recommended: 1200x630px, JPG or PNG
                    </p>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Title */}
            <div className="md:col-span-2">
                <label className="block text-sm font-bold mb-2">Course Title *</label>
                <input
                    {...register('title')}
                    placeholder="e.g., Complete Web Development Bootcamp"
                    className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                />
                {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
            </div>

            {/* Description */}
            <div className="md:col-span-2">
                <label className="block text-sm font-bold mb-2">Description *</label>
                <textarea
                    {...register('description')}
                    rows={4}
                    placeholder="Describe what students will learn in this course..."
                    className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all resize-none"
                />
                {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
            </div>

            {/* Subject */}
            <div>
                <label className="block text-sm font-bold mb-2">Subject *</label>
                <select
                    {...register('subject')}
                    className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                >
                    <option value="">Select Subject</option>
                    <option value="programming">Programming</option>
                    <option value="design">Design</option>
                    <option value="business">Business</option>
                    <option value="marketing">Marketing</option>
                    <option value="mathematics">Mathematics</option>
                    <option value="science">Science</option>
                </select>
                {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>}
            </div>

            {/* Level */}
            <div>
                <label className="block text-sm font-bold mb-2">Level *</label>
                <select
                    {...register('level')}
                    className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                >
                    <option value="">Select Level</option>
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                </select>
                {errors.level && <p className="text-red-500 text-xs mt-1">{errors.level.message}</p>}
            </div>

            {/* Credits */}
            <div>
                <label className="block text-sm font-bold mb-2">Total Credits *</label>
                <input
                    {...register('credits', { valueAsNumber: true })}
                    type="number"
                    min="1"
                    placeholder="100"
                    className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                />
                {errors.credits && <p className="text-red-500 text-xs mt-1">{errors.credits.message}</p>}
            </div>

            {/* Enrollment Limit */}
            <div>
                <label className="block text-sm font-bold mb-2">Enrollment Limit *</label>
                <input
                    {...register('enrollmentLimit', { valueAsNumber: true })}
                    type="number"
                    min="1"
                    placeholder="50"
                    className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                />
                {errors.enrollmentLimit && <p className="text-red-500 text-xs mt-1">{errors.enrollmentLimit.message}</p>}
            </div>

            {/* Prerequisites */}
            <div className="md:col-span-2">
                <label className="block text-sm font-bold mb-2">Prerequisites (Optional)</label>
                <textarea
                    {...register('prerequisites')}
                    rows={2}
                    placeholder="e.g., Basic HTML and CSS knowledge"
                    className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all resize-none"
                />
            </div>

            {/* Certificate */}
            <div className="md:col-span-2">
                <label className="flex items-center gap-3 cursor-pointer">
                    <input
                        {...register('certificateEnabled')}
                        type="checkbox"
                        className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                    />
                    <span className="text-sm font-bold">Issue certificate upon completion</span>
                </label>
            </div>
        </div>
    </motion.div>
);

// Step 2: Syllabus
const Step2Syllabus = ({ modules, onAddModule, onRemoveModule }: any) => (
    <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-6"
    >
        <div className="flex items-center justify-between">
            <div>
                <h3 className="text-xl font-bold">Course Modules</h3>
                <p className="text-sm text-muted-foreground mt-1">
                    Add modules to structure your course content
                </p>
            </div>
            <Button
                type="button"
                onClick={onAddModule}
                className="rounded-2xl px-6"
            >
                <LucidePlus className="w-4 h-4 mr-2" /> Add Module
            </Button>
        </div>

        {modules.length > 0 ? (
            <div className="space-y-4">
                {modules.map((module: Module, index: number) => (
                    <div
                        key={module.id}
                        className="bg-muted/30 border rounded-2xl p-6 hover:shadow-md transition-all group"
                    >
                        <div className="flex items-start gap-4">
                            <div className="cursor-move text-muted-foreground hover:text-foreground">
                                <LucideGripVertical className="w-5 h-5" />
                            </div>
                            <div className="flex-1">
                                <div className="flex items-start justify-between mb-2">
                                    <div>
                                        <h4 className="font-bold text-lg">Module {index + 1}: {module.title}</h4>
                                        <p className="text-sm text-muted-foreground mt-1">{module.description}</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => onRemoveModule(module.id)}
                                        className="p-2 hover:bg-red-50 rounded-xl transition-colors opacity-0 group-hover:opacity-100"
                                    >
                                        <LucideTrash2 className="w-4 h-4 text-red-600" />
                                    </button>
                                </div>
                                <div className="flex items-center gap-4 text-xs text-muted-foreground mt-3">
                                    <span className="flex items-center gap-1">
                                        <LucideVideo className="w-3 h-3" /> {module.duration}
                                    </span>
                                    <span>{module.topics.length} topics</span>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        ) : (
            <div className="py-20 text-center bg-muted/20 rounded-2xl border-dashed border-2">
                <LucideBookOpen className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="font-bold mb-2">No modules added yet</h3>
                <p className="text-sm text-muted-foreground mb-6">
                    Start building your course by adding modules
                </p>
                <Button type="button" onClick={onAddModule} className="rounded-2xl">
                    <LucidePlus className="w-4 h-4 mr-2" /> Add First Module
                </Button>
            </div>
        )}
    </motion.div>
);

// Step 3: Materials
const Step3Materials = ({ materials, onAddMaterial, onRemoveMaterial }: any) => (
    <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-6"
    >
        <div className="flex items-center justify-between">
            <div>
                <h3 className="text-xl font-bold">Course Materials</h3>
                <p className="text-sm text-muted-foreground mt-1">
                    Upload resources and add external links
                </p>
            </div>
            <Button
                type="button"
                onClick={onAddMaterial}
                className="rounded-2xl px-6"
            >
                <LucidePlus className="w-4 h-4 mr-2" /> Add Material
            </Button>
        </div>

        {materials.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {materials.map((material: Material) => (
                    <div
                        key={material.id}
                        className="bg-muted/30 border rounded-2xl p-4 hover:shadow-md transition-all group flex items-center gap-4"
                    >
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${material.type === 'pdf' ? 'bg-red-100 text-red-600' :
                                material.type === 'video' ? 'bg-blue-100 text-blue-600' :
                                    'bg-green-100 text-green-600'
                            }`}>
                            {material.type === 'pdf' && <LucideFileText className="w-6 h-6" />}
                            {material.type === 'video' && <LucideVideo className="w-6 h-6" />}
                            {material.type === 'link' && <LucideLink className="w-6 h-6" />}
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="font-bold text-sm truncate">{material.title}</p>
                            <p className="text-xs text-muted-foreground truncate">{material.url}</p>
                        </div>
                        <button
                            type="button"
                            onClick={() => onRemoveMaterial(material.id)}
                            className="p-2 hover:bg-red-50 rounded-xl transition-colors opacity-0 group-hover:opacity-100"
                        >
                            <LucideX className="w-4 h-4 text-red-600" />
                        </button>
                    </div>
                ))}
            </div>
        ) : (
            <div className="py-20 text-center bg-muted/20 rounded-2xl border-dashed border-2">
                <LucideUpload className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="font-bold mb-2">No materials added yet</h3>
                <p className="text-sm text-muted-foreground mb-6">
                    Add PDFs, videos, or external links
                </p>
                <Button type="button" onClick={onAddMaterial} className="rounded-2xl">
                    <LucidePlus className="w-4 h-4 mr-2" /> Add First Material
                </Button>
            </div>
        )}
    </motion.div>
);

// Step 4: Review
const Step4Review = ({ formData, thumbnail, modules, materials }: any) => (
    <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className="space-y-6"
    >
        <div>
            <h3 className="text-xl font-bold mb-2">Review Your Course</h3>
            <p className="text-sm text-muted-foreground">
                Make sure everything looks good before publishing
            </p>
        </div>

        <div className="bg-muted/20 rounded-2xl p-6 space-y-6">
            {/* Thumbnail & Basic Info */}
            <div className="flex gap-6">
                {thumbnail && (
                    <img src={thumbnail} alt="Course" className="w-48 h-32 rounded-2xl object-cover" />
                )}
                <div className="flex-1">
                    <h4 className="text-2xl font-bold mb-2">{formData.title}</h4>
                    <p className="text-muted-foreground mb-4">{formData.description}</p>
                    <div className="flex flex-wrap gap-2">
                        <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-bold rounded-full">
                            {formData.subject}
                        </span>
                        <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs font-bold rounded-full">
                            {formData.level}
                        </span>
                        <span className="px-3 py-1 bg-green-100 text-green-600 text-xs font-bold rounded-full">
                            {formData.credits} Credits
                        </span>
                    </div>
                </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t">
                <div>
                    <p className="text-xs text-muted-foreground mb-1">Modules</p>
                    <p className="text-2xl font-bold">{modules.length}</p>
                </div>
                <div>
                    <p className="text-xs text-muted-foreground mb-1">Materials</p>
                    <p className="text-2xl font-bold">{materials.length}</p>
                </div>
                <div>
                    <p className="text-xs text-muted-foreground mb-1">Max Students</p>
                    <p className="text-2xl font-bold">{formData.enrollmentLimit}</p>
                </div>
            </div>
        </div>

        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 text-sm">
            <p className="font-bold text-blue-900 mb-2">✓ Ready to Publish</p>
            <p className="text-blue-800">
                Your course will be visible to students immediately after publishing.
                You can edit it anytime from your courses dashboard.
            </p>
        </div>
    </motion.div>
);

// Module Form Modal
const ModuleFormModal = ({ onClose, onSave }: any) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [duration, setDuration] = useState('');
    const [topics, setTopics] = useState<string[]>([]);
    const [newTopic, setNewTopic] = useState('');

    const handleSave = () => {
        if (!title || !description || !duration) {
            toast.error('Please fill all required fields');
            return;
        }
        onSave({ title, description, duration, topics });
    };

    const addTopic = () => {
        if (newTopic.trim()) {
            setTopics([...topics, newTopic.trim()]);
            setNewTopic('');
        }
    };

    return (
        <>
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" onClick={onClose} />
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="fixed inset-0 flex items-center justify-center z-50 p-6"
            >
                <div className="bg-white rounded-[40px] p-10 max-w-2xl w-full shadow-2xl max-h-[90vh] overflow-y-auto">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold">Add Module</h2>
                        <button onClick={onClose} className="p-2 hover:bg-muted rounded-full">
                            <LucideX className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold mb-2">Module Title *</label>
                            <input
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="e.g., Introduction to React"
                                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold mb-2">Description *</label>
                            <textarea
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                                rows={3}
                                placeholder="What will students learn in this module?"
                                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary resize-none"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold mb-2">Duration *</label>
                            <input
                                value={duration}
                                onChange={(e) => setDuration(e.target.value)}
                                placeholder="e.g., 2 hours"
                                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold mb-2">Topics Covered</label>
                            <div className="flex gap-2 mb-3">
                                <input
                                    value={newTopic}
                                    onChange={(e) => setNewTopic(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addTopic())}
                                    placeholder="Add a topic"
                                    className="flex-1 px-4 py-2 rounded-xl border-2 border-gray-200 outline-none focus:border-primary"
                                />
                                <Button type="button" onClick={addTopic} className="rounded-xl">
                                    <LucidePlus className="w-4 h-4" />
                                </Button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {topics.map((topic, i) => (
                                    <span
                                        key={i}
                                        className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full flex items-center gap-2"
                                    >
                                        {topic}
                                        <button
                                            type="button"
                                            onClick={() => setTopics(topics.filter((_, idx) => idx !== i))}
                                            className="hover:text-red-600"
                                        >
                                            <LucideX className="w-3 h-3" />
                                        </button>
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="flex gap-3 pt-6 border-t">
                            <Button type="button" variant="outline" onClick={onClose} className="flex-1 rounded-2xl">
                                Cancel
                            </Button>
                            <Button type="button" onClick={handleSave} className="flex-1 rounded-2xl">
                                Add Module
                            </Button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </>
    );
};

// Material Form Modal
const MaterialFormModal = ({ onClose, onSave }: any) => {
    const [type, setType] = useState<'pdf' | 'video' | 'link'>('pdf');
    const [title, setTitle] = useState('');
    const [url, setUrl] = useState('');

    const handleSave = () => {
        if (!title || !url) {
            toast.error('Please fill all fields');
            return;
        }
        onSave({ type, title, url });
    };

    return (
        <>
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" onClick={onClose} />
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="fixed inset-0 flex items-center justify-center z-50 p-6"
            >
                <div className="bg-white rounded-[40px] p-10 max-w-lg w-full shadow-2xl">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold">Add Material</h2>
                        <button onClick={onClose} className="p-2 hover:bg-muted rounded-full">
                            <LucideX className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold mb-2">Material Type</label>
                            <div className="grid grid-cols-3 gap-3">
                                {(['pdf', 'video', 'link'] as const).map((t) => (
                                    <button
                                        key={t}
                                        type="button"
                                        onClick={() => setType(t)}
                                        className={`p-4 rounded-2xl border-2 transition-all ${type === t
                                                ? 'border-primary bg-primary/5'
                                                : 'border-gray-200 hover:border-gray-300'
                                            }`}
                                    >
                                        <div className="text-center">
                                            {t === 'pdf' && <LucideFileText className="w-6 h-6 mx-auto mb-2" />}
                                            {t === 'video' && <LucideVideo className="w-6 h-6 mx-auto mb-2" />}
                                            {t === 'link' && <LucideLink className="w-6 h-6 mx-auto mb-2" />}
                                            <p className="text-xs font-bold capitalize">{t}</p>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold mb-2">Title</label>
                            <input
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="e.g., Course Handbook"
                                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-bold mb-2">
                                {type === 'link' ? 'URL' : 'File URL'}
                            </label>
                            <input
                                value={url}
                                onChange={(e) => setUrl(e.target.value)}
                                placeholder="https://..."
                                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary"
                            />
                        </div>

                        <div className="flex gap-3 pt-6 border-t">
                            <Button type="button" variant="outline" onClick={onClose} className="flex-1 rounded-2xl">
                                Cancel
                            </Button>
                            <Button type="button" onClick={handleSave} className="flex-1 rounded-2xl">
                                Add Material
                            </Button>
                        </div>
                    </div>
                </div>
            </motion.div>
        </>
    );
};

export default CreateCourse;
