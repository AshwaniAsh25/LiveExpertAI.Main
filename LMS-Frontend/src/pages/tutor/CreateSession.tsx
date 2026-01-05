import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    LucideArrowLeft,
    LucideCalendar,
    LucideClock,
    LucideUsers,
    LucideCoins,
    LucideUpload,
    LucideLink,
    LucideX,
    LucideCheck,
    LucideRepeat,
    LucideVideo,
    LucideFileText
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-hot-toast';

const sessionSchema = z.object({
    title: z.string().min(5, 'Title must be at least 5 characters'),
    description: z.string().min(20, 'Description must be at least 20 characters'),
    subject: z.string().min(1, 'Please select a subject'),
    sessionType: z.enum(['one-on-one', 'group']),
    maxStudents: z.number().min(1).max(50).optional(),
    date: z.string().min(1, 'Please select a date'),
    time: z.string().min(1, 'Please select a time'),
    duration: z.number().min(30, 'Minimum 30 minutes'),
    credits: z.number().min(1, 'Credits must be at least 1'),
    autoApprove: z.boolean(),
    recordSession: z.boolean(),
    allowLateJoin: z.number().min(0).max(30),
    recurring: z.boolean(),
    recurringPattern: z.enum(['daily', 'weekly', 'monthly']).optional(),
    recurringEndDate: z.string().optional(),
});

type SessionForm = z.infer<typeof sessionSchema>;

const CreateSession = () => {
    const navigate = useNavigate();
    const [materials, setMaterials] = useState<any[]>([]);
    const [showMaterialModal, setShowMaterialModal] = useState(false);

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors },
    } = useForm<SessionForm>({
        resolver: zodResolver(sessionSchema),
        defaultValues: {
            sessionType: 'one-on-one',
            duration: 60,
            credits: 100,
            autoApprove: true,
            recordSession: true,
            allowLateJoin: 5,
            recurring: false,
        },
    });

    const sessionType = watch('sessionType');
    const recurring = watch('recurring');
    const credits = watch('credits');

    const onSubmit = async (data: SessionForm) => {
        try {
            // TODO: API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            console.log('Session Data:', { ...data, materials });
            toast.success('Session created successfully!');
            navigate('/tutor/sessions');
        } catch (error) {
            toast.error('Failed to create session');
        }
    };

    const saveDraft = () => {
        toast.success('Draft saved!');
    };

    const addMaterial = (material: any) => {
        setMaterials([...materials, { ...material, id: Date.now().toString() }]);
        setShowMaterialModal(false);
        toast.success('Material added!');
    };

    const removeMaterial = (id: string) => {
        setMaterials(materials.filter(m => m.id !== id));
        toast.success('Material removed');
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <button
                        onClick={() => navigate('/tutor/sessions')}
                        className="p-2 hover:bg-muted rounded-xl transition-colors"
                    >
                        <LucideArrowLeft className="w-5 h-5" />
                    </button>
                    <div>
                        <h1 className="text-3xl font-bold">Create New Session</h1>
                        <p className="text-muted-foreground text-sm mt-1">
                            Set up a live learning session for your students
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

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Basic Information Card */}
                <div className="bg-card border rounded-[32px] p-8 space-y-6">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <LucideFileText className="w-5 h-5 text-primary" />
                        Basic Information
                    </h2>

                    {/* Title */}
                    <div>
                        <label className="block text-sm font-bold mb-2">Session Title *</label>
                        <input
                            {...register('title')}
                            placeholder="e.g., Introduction to React Hooks"
                            className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                        />
                        {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message}</p>}
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-sm font-bold mb-2">Description *</label>
                        <textarea
                            {...register('description')}
                            rows={4}
                            placeholder="Describe what students will learn in this session..."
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
                            <option value="languages">Languages</option>
                        </select>
                        {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>}
                    </div>
                </div>

                {/* Session Type Card */}
                <div className="bg-card border rounded-[32px] p-8 space-y-6">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <LucideUsers className="w-5 h-5 text-primary" />
                        Session Type
                    </h2>

                    <div className="grid grid-cols-2 gap-4">
                        <button
                            type="button"
                            onClick={() => setValue('sessionType', 'one-on-one')}
                            className={`p-6 rounded-2xl border-2 transition-all ${sessionType === 'one-on-one'
                                    ? 'border-primary bg-primary/5'
                                    : 'border-gray-200 hover:border-gray-300'
                                }`}
                        >
                            <div className="text-center">
                                <div className={`w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center ${sessionType === 'one-on-one' ? 'bg-primary text-white' : 'bg-muted'
                                    }`}>
                                    <LucideUsers className="w-6 h-6" />
                                </div>
                                <h3 className="font-bold mb-1">One-on-One</h3>
                                <p className="text-xs text-muted-foreground">Private session with one student</p>
                            </div>
                        </button>

                        <button
                            type="button"
                            onClick={() => setValue('sessionType', 'group')}
                            className={`p-6 rounded-2xl border-2 transition-all ${sessionType === 'group'
                                    ? 'border-primary bg-primary/5'
                                    : 'border-gray-200 hover:border-gray-300'
                                }`}
                        >
                            <div className="text-center">
                                <div className={`w-12 h-12 rounded-full mx-auto mb-3 flex items-center justify-center ${sessionType === 'group' ? 'bg-primary text-white' : 'bg-muted'
                                    }`}>
                                    <LucideUsers className="w-6 h-6" />
                                </div>
                                <h3 className="font-bold mb-1">Group Session</h3>
                                <p className="text-xs text-muted-foreground">Teach multiple students together</p>
                            </div>
                        </button>
                    </div>

                    {sessionType === 'group' && (
                        <div>
                            <label className="block text-sm font-bold mb-2">Maximum Students *</label>
                            <input
                                {...register('maxStudents', { valueAsNumber: true })}
                                type="number"
                                min="2"
                                max="50"
                                placeholder="e.g., 10"
                                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                            />
                            {errors.maxStudents && <p className="text-red-500 text-xs mt-1">{errors.maxStudents.message}</p>}
                        </div>
                    )}
                </div>

                {/* Scheduling Card */}
                <div className="bg-card border rounded-[32px] p-8 space-y-6">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <LucideCalendar className="w-5 h-5 text-primary" />
                        Scheduling
                    </h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Date */}
                        <div>
                            <label className="block text-sm font-bold mb-2">Date *</label>
                            <input
                                {...register('date')}
                                type="date"
                                min={new Date().toISOString().split('T')[0]}
                                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                            />
                            {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date.message}</p>}
                        </div>

                        {/* Time */}
                        <div>
                            <label className="block text-sm font-bold mb-2">Time *</label>
                            <input
                                {...register('time')}
                                type="time"
                                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                            />
                            {errors.time && <p className="text-red-500 text-xs mt-1">{errors.time.message}</p>}
                        </div>

                        {/* Duration */}
                        <div>
                            <label className="block text-sm font-bold mb-2">Duration (minutes) *</label>
                            <select
                                {...register('duration', { valueAsNumber: true })}
                                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                            >
                                <option value={30}>30 minutes</option>
                                <option value={60}>60 minutes</option>
                                <option value={90}>90 minutes</option>
                                <option value={120}>120 minutes</option>
                            </select>
                            {errors.duration && <p className="text-red-500 text-xs mt-1">{errors.duration.message}</p>}
                        </div>

                        {/* Allow Late Join */}
                        <div>
                            <label className="block text-sm font-bold mb-2">Allow Late Join (minutes)</label>
                            <input
                                {...register('allowLateJoin', { valueAsNumber: true })}
                                type="number"
                                min="0"
                                max="30"
                                placeholder="5"
                                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                            />
                            <p className="text-xs text-muted-foreground mt-1">Students can join up to X minutes late</p>
                        </div>
                    </div>

                    {/* Recurring Session */}
                    <div className="pt-4 border-t">
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                {...register('recurring')}
                                type="checkbox"
                                className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                            />
                            <div>
                                <span className="text-sm font-bold flex items-center gap-2">
                                    <LucideRepeat className="w-4 h-4" />
                                    Recurring Session
                                </span>
                                <p className="text-xs text-muted-foreground">Repeat this session on a schedule</p>
                            </div>
                        </label>

                        {recurring && (
                            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 pl-8">
                                <div>
                                    <label className="block text-sm font-bold mb-2">Repeat Pattern</label>
                                    <select
                                        {...register('recurringPattern')}
                                        className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                                    >
                                        <option value="daily">Daily</option>
                                        <option value="weekly">Weekly</option>
                                        <option value="monthly">Monthly</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold mb-2">End Date</label>
                                    <input
                                        {...register('recurringEndDate')}
                                        type="date"
                                        min={new Date().toISOString().split('T')[0]}
                                        className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Pricing Card */}
                <div className="bg-card border rounded-[32px] p-8 space-y-6">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <LucideCoins className="w-5 h-5 text-primary" />
                        Pricing
                    </h2>

                    <div>
                        <label className="block text-sm font-bold mb-2">Credits per Session *</label>
                        <input
                            {...register('credits', { valueAsNumber: true })}
                            type="number"
                            min="1"
                            placeholder="100"
                            className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                        />
                        {errors.credits && <p className="text-red-500 text-xs mt-1">{errors.credits.message}</p>}
                        <p className="text-sm text-muted-foreground mt-2">
                            Equivalent to ₹{(credits * 0.10).toFixed(2)}
                        </p>
                    </div>

                    <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4">
                        <p className="text-sm text-blue-900">
                            <strong>Suggested Pricing:</strong> Based on your profile and subject, we recommend 80-120 credits for this session.
                        </p>
                    </div>
                </div>

                {/* Materials Card */}
                <div className="bg-card border rounded-[32px] p-8 space-y-6">
                    <div className="flex items-center justify-between">
                        <h2 className="text-xl font-bold flex items-center gap-2">
                            <LucideUpload className="w-5 h-5 text-primary" />
                            Session Materials (Optional)
                        </h2>
                        <Button
                            type="button"
                            onClick={() => setShowMaterialModal(true)}
                            variant="outline"
                            className="rounded-2xl"
                        >
                            <LucideUpload className="w-4 h-4 mr-2" /> Add Material
                        </Button>
                    </div>

                    {materials.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {materials.map((material) => (
                                <div
                                    key={material.id}
                                    className="bg-muted/30 border rounded-2xl p-4 flex items-center gap-4 group"
                                >
                                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${material.type === 'file' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'
                                        }`}>
                                        {material.type === 'file' ? <LucideFileText className="w-6 h-6" /> : <LucideLink className="w-6 h-6" />}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <p className="font-bold text-sm truncate">{material.title}</p>
                                        <p className="text-xs text-muted-foreground truncate">{material.url || material.fileName}</p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => removeMaterial(material.id)}
                                        className="p-2 hover:bg-red-50 rounded-xl transition-colors opacity-0 group-hover:opacity-100"
                                    >
                                        <LucideX className="w-4 h-4 text-red-600" />
                                    </button>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="py-12 text-center bg-muted/20 rounded-2xl border-dashed border-2">
                            <LucideUpload className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                            <p className="text-sm text-muted-foreground">No materials added yet</p>
                        </div>
                    )}
                </div>

                {/* Settings Card */}
                <div className="bg-card border rounded-[32px] p-8 space-y-6">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <LucideVideo className="w-5 h-5 text-primary" />
                        Session Settings
                    </h2>

                    <div className="space-y-4">
                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                {...register('autoApprove')}
                                type="checkbox"
                                className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                            />
                            <div>
                                <span className="text-sm font-bold">Auto-approve Bookings</span>
                                <p className="text-xs text-muted-foreground">Students can book instantly without your approval</p>
                            </div>
                        </label>

                        <label className="flex items-center gap-3 cursor-pointer">
                            <input
                                {...register('recordSession')}
                                type="checkbox"
                                className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                            />
                            <div>
                                <span className="text-sm font-bold">Record Session</span>
                                <p className="text-xs text-muted-foreground">Session will be recorded and available for students</p>
                            </div>
                        </label>
                    </div>
                </div>

                {/* Submit Buttons */}
                <div className="flex gap-4">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={() => navigate('/tutor/sessions')}
                        className="flex-1 rounded-2xl py-6"
                    >
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        className="flex-1 rounded-2xl py-6 font-bold shadow-lg shadow-primary/20"
                    >
                        <LucideCheck className="w-5 h-5 mr-2" /> Create Session
                    </Button>
                </div>
            </form>

            {/* Material Modal */}
            {showMaterialModal && (
                <MaterialModal
                    onClose={() => setShowMaterialModal(false)}
                    onSave={addMaterial}
                />
            )}
        </div>
    );
};

// Material Modal Component
const MaterialModal = ({ onClose, onSave }: any) => {
    const [type, setType] = useState<'file' | 'link'>('file');
    const [title, setTitle] = useState('');
    const [url, setUrl] = useState('');
    const [fileName, setFileName] = useState('');

    const handleSave = () => {
        if (!title || (type === 'link' && !url) || (type === 'file' && !fileName)) {
            toast.error('Please fill all fields');
            return;
        }
        onSave({ type, title, url, fileName });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setFileName(file.name);
            setTitle(title || file.name);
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
                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    type="button"
                                    onClick={() => setType('file')}
                                    className={`p-4 rounded-2xl border-2 transition-all ${type === 'file'
                                            ? 'border-primary bg-primary/5'
                                            : 'border-gray-200 hover:border-gray-300'
                                        }`}
                                >
                                    <LucideFileText className="w-6 h-6 mx-auto mb-2" />
                                    <p className="text-xs font-bold">File Upload</p>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setType('link')}
                                    className={`p-4 rounded-2xl border-2 transition-all ${type === 'link'
                                            ? 'border-primary bg-primary/5'
                                            : 'border-gray-200 hover:border-gray-300'
                                        }`}
                                >
                                    <LucideLink className="w-6 h-6 mx-auto mb-2" />
                                    <p className="text-xs font-bold">External Link</p>
                                </button>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-bold mb-2">Title</label>
                            <input
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="e.g., Session Notes"
                                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary"
                            />
                        </div>

                        {type === 'file' ? (
                            <div>
                                <label className="block text-sm font-bold mb-2">Upload File</label>
                                <input
                                    type="file"
                                    onChange={handleFileChange}
                                    className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary"
                                />
                                {fileName && <p className="text-xs text-muted-foreground mt-2">Selected: {fileName}</p>}
                            </div>
                        ) : (
                            <div>
                                <label className="block text-sm font-bold mb-2">URL</label>
                                <input
                                    value={url}
                                    onChange={(e) => setUrl(e.target.value)}
                                    placeholder="https://..."
                                    className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary"
                                />
                            </div>
                        )}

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

export default CreateSession;
