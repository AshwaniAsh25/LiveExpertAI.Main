import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/common/Button';
import { LucideBook, LucideBrainCircuit, LucideStar } from 'lucide-react';

const specialtiesSchema = z.object({
    primaryCategory: z.string().min(1, 'Primary category is required'),
    subjects: z.array(z.string()).min(1, 'Select at least one subject'),
    expertiseLevel: z.string().min(1, 'Select your expertise level'),
});

type SpecialtiesValues = z.infer<typeof specialtiesSchema>;

interface Props {
    onNext: (data: SpecialtiesValues) => void;
    initialData?: Partial<SpecialtiesValues>;
}

const categories = [
    'Programming', 'Mathematics', 'Science', 'Languages', 'Business', 'Art & Design'
];

const subjectsMap: Record<string, string[]> = {
    'Programming': ['React', 'Python', 'Node.js', 'Go', 'Flutter', 'Data Science'],
    'Mathematics': ['Algebra', 'Calculus', 'Statistics', 'Geometry', 'Logic'],
    'Science': ['Physics', 'Chemistry', 'Biology', 'Environmental Science'],
    'Languages': ['English', 'Spanish', 'French', 'German', 'Hindi'],
    'Business': ['Marketing', 'Finance', 'Strategy', 'Public Speaking'],
    'Art & Design': ['UI/UX', 'Graphic Design', 'Video Editing', 'Music']
};

const SpecialtiesStep = ({ onNext, initialData }: Props) => {
    const {
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors },
    } = useForm<SpecialtiesValues>({
        resolver: zodResolver(specialtiesSchema),
        defaultValues: {
            primaryCategory: initialData?.primaryCategory || '',
            subjects: initialData?.subjects || [],
            expertiseLevel: initialData?.expertiseLevel || 'intermediate',
        },
    });

    const selectedCategory = watch('primaryCategory');
    const selectedSubjects = watch('subjects');

    const toggleSubject = (subject: string) => {
        const current = [...selectedSubjects];
        const index = current.indexOf(subject);
        if (index > -1) {
            current.splice(index, 1);
        } else {
            current.push(subject);
        }
        setValue('subjects', current, { shouldValidate: true });
    };

    return (
        <form onSubmit={handleSubmit(onNext)} className="space-y-8">
            <div className="space-y-4">
                <label className="text-sm font-bold flex items-center gap-2">
                    <LucideBook className="w-4 h-4 text-primary" /> Primary Category
                </label>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => {
                                setValue('primaryCategory', cat);
                                setValue('subjects', []);
                            }}
                            className={`p-4 rounded-xl border text-sm font-semibold transition-all ${selectedCategory === cat
                                    ? 'bg-primary border-primary text-white shadow-lg shadow-primary/20'
                                    : 'bg-background hover:border-primary/50 text-muted-foreground'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
                {errors.primaryCategory && <p className="text-xs text-destructive">{errors.primaryCategory.message}</p>}
            </div>

            {selectedCategory && (
                <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
                    <label className="text-sm font-bold flex items-center gap-2">
                        <LucideBrainCircuit className="w-4 h-4 text-primary" /> Select Your Subjects
                    </label>
                    <div className="flex flex-wrap gap-2">
                        {subjectsMap[selectedCategory].map((sub) => (
                            <button
                                key={sub}
                                type="button"
                                onClick={() => toggleSubject(sub)}
                                className={`px-4 py-2 rounded-full border text-xs font-bold transition-all ${selectedSubjects.includes(sub)
                                        ? 'bg-indigo-50 border-indigo-600 text-indigo-700'
                                        : 'bg-background hover:bg-muted text-muted-foreground'
                                    }`}
                            >
                                {sub}
                            </button>
                        ))}
                    </div>
                    {errors.subjects && <p className="text-xs text-destructive">{errors.subjects.message}</p>}
                </div>
            )}

            <div className="space-y-4">
                <label className="text-sm font-bold flex items-center gap-2">
                    <LucideStar className="w-4 h-4 text-primary" /> Expertise Level
                </label>
                <div className="flex gap-3">
                    {['Beginner', 'Intermediate', 'Advanced', 'Industry Expert'].map((level) => (
                        <label key={level} className="flex-1 cursor-pointer">
                            <input
                                type="radio"
                                {...register('expertiseLevel')}
                                value={level.toLowerCase()}
                                className="sr-only peer"
                            />
                            <div className="p-3 text-center rounded-xl border text-xs font-bold peer-checked:bg-slate-900 peer-checked:text-white peer-checked:border-slate-900 transition-all">
                                {level}
                            </div>
                        </label>
                    ))}
                </div>
            </div>

            <Button type="submit" className="w-full py-6 rounded-xl font-bold">
                Continue to Biography
            </Button>
        </form>
    );
};

export default SpecialtiesStep;
