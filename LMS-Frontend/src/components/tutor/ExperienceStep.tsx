import React from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/common/Button';
import { LucideGraduationCap, LucideBriefcase, LucidePlus, LucideTrash2 } from 'lucide-react';

const expSchema = z.object({
    education: z.array(z.object({
        degree: z.string().min(1, 'Degree is required'),
        institution: z.string().min(1, 'Institution is required'),
        year: z.string().min(4, 'Year is required'),
    })).min(1, 'Add at least one education entry'),
    experience: z.array(z.object({
        title: z.string().min(1, 'Title is required'),
        company: z.string().min(1, 'Company is required'),
        duration: z.string().min(1, 'Duration is required'),
    })).min(1, 'Add at least one experience entry'),
});

type ExpValues = z.infer<typeof expSchema>;

interface Props {
    onNext: (data: ExpValues) => void;
    onBack: () => void;
    initialData?: Partial<ExpValues>;
}

const ExperienceStep = ({ onNext, onBack, initialData }: Props) => {
    const {
        register,
        control,
        handleSubmit,
        formState: { errors },
    } = useForm<ExpValues>({
        resolver: zodResolver(expSchema),
        defaultValues: {
            education: initialData?.education || [{ degree: '', institution: '', year: '' }],
            experience: initialData?.experience || [{ title: '', company: '', duration: '' }],
        },
    });

    const { fields: eduFields, append: appendEdu, remove: removeEdu } = useFieldArray({
        control,
        name: "education"
    });

    const { fields: expFields, append: appendExp, remove: removeExp } = useFieldArray({
        control,
        name: "experience"
    });

    return (
        <form onSubmit={handleSubmit(onNext)} className="space-y-10">
            {/* Education */}
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <label className="text-sm font-bold flex items-center gap-2 uppercase tracking-widest text-primary">
                        <LucideGraduationCap className="w-4 h-4" /> Education
                    </label>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => appendEdu({ degree: '', institution: '', year: '' })}
                        className="text-primary font-bold text-xs"
                    >
                        <LucidePlus className="w-3 h-3 mr-1" /> Add More
                    </Button>
                </div>

                <div className="space-y-4">
                    {eduFields.map((field, index) => (
                        <div key={field.id} className="p-4 bg-muted/20 border rounded-2xl relative group">
                            {eduFields.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() => removeEdu(index)}
                                    className="absolute top-4 right-4 text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <LucideTrash2 className="w-4 h-4" />
                                </button>
                            )}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    {...register(`education.${index}.degree`)}
                                    placeholder="Degree (e.g. B.Tech in Computer Science)"
                                    className="bg-background border rounded-lg px-3 py-2 text-xs outline-none focus:ring-1 focus:ring-primary"
                                />
                                <input
                                    {...register(`education.${index}.institution`)}
                                    placeholder="Institution/University"
                                    className="bg-background border rounded-lg px-3 py-2 text-xs outline-none focus:ring-1 focus:ring-primary"
                                />
                                <input
                                    {...register(`education.${index}.year`)}
                                    placeholder="Year of Completion"
                                    className="bg-background border rounded-lg px-3 py-2 text-xs outline-none focus:ring-1 focus:ring-primary md:col-span-2"
                                />
                            </div>
                        </div>
                    ))}
                </div>
                {errors.education && <p className="text-xs text-destructive">{errors.education.root?.message}</p>}
            </div>

            {/* Experience */}
            <div className="space-y-4">
                <div className="flex justify-between items-center">
                    <label className="text-sm font-bold flex items-center gap-2 uppercase tracking-widest text-indigo-600">
                        <LucideBriefcase className="w-4 h-4" /> Experience
                    </label>
                    <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => appendExp({ title: '', company: '', duration: '' })}
                        className="text-indigo-600 font-bold text-xs"
                    >
                        <LucidePlus className="w-3 h-3 mr-1" /> Add More
                    </Button>
                </div>

                <div className="space-y-4">
                    {expFields.map((field, index) => (
                        <div key={field.id} className="p-4 bg-muted/20 border rounded-2xl relative group">
                            {expFields.length > 1 && (
                                <button
                                    type="button"
                                    onClick={() => removeExp(index)}
                                    className="absolute top-4 right-4 text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <LucideTrash2 className="w-4 h-4" />
                                </button>
                            )}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <input
                                    {...register(`experience.${index}.title`)}
                                    placeholder="Title (e.g. Senior Software Engineer)"
                                    className="bg-background border rounded-lg px-3 py-2 text-xs outline-none focus:ring-1 focus:ring-primary"
                                />
                                <input
                                    {...register(`experience.${index}.company`)}
                                    placeholder="Company Name"
                                    className="bg-background border rounded-lg px-3 py-2 text-xs outline-none focus:ring-1 focus:ring-primary"
                                />
                                <input
                                    {...register(`experience.${index}.duration`)}
                                    placeholder="Duration (e.g. 2018 - 2022)"
                                    className="bg-background border rounded-lg px-3 py-2 text-xs outline-none focus:ring-1 focus:ring-primary md:col-span-2"
                                />
                            </div>
                        </div>
                    ))}
                </div>
                {errors.experience && <p className="text-xs text-destructive">{errors.experience.root?.message}</p>}
            </div>

            <div className="flex gap-4">
                <Button variant="ghost" onClick={onBack} className="flex-1">Back</Button>
                <Button type="submit" className="flex-[2] py-6 rounded-xl font-bold">Continue to Certifications</Button>
            </div>
        </form>
    );
};

export default ExperienceStep;
