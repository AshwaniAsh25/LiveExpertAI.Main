import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/common/Button';
import { LucideQuote, LucideVideo, LucideFileText } from 'lucide-react';

const bioSchema = z.object({
    tagline: z.string().min(10, 'Tagline should be at least 10 characters').max(100),
    bio: z.string().min(50, 'Bio should be at least 50 characters').max(2000),
    videoIntroUrl: z.string().url('Invalid URL').optional().or(z.literal('')),
});

type BioValues = z.infer<typeof bioSchema>;

interface Props {
    onNext: (data: BioValues) => void;
    onBack: () => void;
    initialData?: Partial<BioValues>;
}

const BioStep = ({ onNext, onBack, initialData }: Props) => {
    const {
        register,
        handleSubmit,
        watch,
        formState: { errors },
    } = useForm<BioValues>({
        resolver: zodResolver(bioSchema),
        defaultValues: initialData,
    });

    const bioContent = watch('bio', '');

    return (
        <form onSubmit={handleSubmit(onNext)} className="space-y-8">
            <div className="space-y-2">
                <label className="text-sm font-bold flex items-center gap-2">
                    <LucideQuote className="w-4 h-4 text-primary" /> Professional Tagline
                </label>
                <input
                    {...register('tagline')}
                    placeholder="e.g. Senior Full Stack Engineer at Google with 8 years of teaching experience"
                    className="w-full bg-background border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none"
                />
                <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">A short, catchy headline for your profile card.</p>
                {errors.tagline && <p className="text-xs text-destructive">{errors.tagline.message}</p>}
            </div>

            <div className="space-y-2">
                <div className="flex justify-between items-center">
                    <label className="text-sm font-bold flex items-center gap-2">
                        <LucideFileText className="w-4 h-4 text-primary" /> About Me (Detailed Bio)
                    </label>
                    <span className="text-xs font-bold text-muted-foreground">{bioContent.length}/2000</span>
                </div>
                <textarea
                    {...register('bio')}
                    rows={6}
                    placeholder="Describe your background, teaching style, and what students can expect from your sessions..."
                    className="w-full bg-background border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary outline-none resize-none"
                />
                {errors.bio && <p className="text-xs text-destructive">{errors.bio.message}</p>}
            </div>

            <div className="space-y-4">
                <label className="text-sm font-bold flex items-center gap-2">
                    <LucideVideo className="w-4 h-4 text-primary" /> Video Introduction (Optional)
                </label>
                <div className="p-6 border-2 border-dashed rounded-2xl bg-muted/30 flex flex-col items-center justify-center text-center">
                    <div className="w-12 h-12 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
                        <LucideVideo className="w-6 h-6" />
                    </div>
                    <p className="text-sm font-bold mb-2">Engage more students with a video</p>
                    <p className="text-xs text-muted-foreground mb-4 max-w-[240px]">Tutors with video intros get 3x more trial bookings.</p>
                    <input
                        {...register('videoIntroUrl')}
                        type="text"
                        placeholder="Paste YouTube or Vimeo URL here"
                        className="w-full max-w-sm bg-background border rounded-lg px-3 py-2 text-xs focus:ring-1 focus:ring-primary outline-none"
                    />
                </div>
                {errors.videoIntroUrl && <p className="text-xs text-destructive">{errors.videoIntroUrl.message}</p>}
            </div>

            <div className="flex gap-4">
                <Button variant="ghost" onClick={onBack} className="flex-1">Back</Button>
                <Button type="submit" className="flex-[2] py-6 rounded-xl font-bold">Continue to Experience</Button>
            </div>
        </form>
    );
};

export default BioStep;
