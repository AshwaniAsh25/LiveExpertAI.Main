import React from 'react';
import { Button } from '@/components/common/Button';
import { LucideAward, LucideUpload, LucideCheckCircle2, LucideFileText } from 'lucide-react';
import { toast } from 'react-hot-toast';

interface Props {
    onComplete: () => void;
    onBack: () => void;
}

const CertificationStep = ({ onComplete, onBack }: Props) => {
    const [files, setFiles] = React.useState<{ name: string, size: string }[]>([]);
    const [loading, setLoading] = React.useState(false);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newFiles = Array.from(e.target.files || []).map(f => ({
            name: f.name,
            size: (f.size / 1024 / 1024).toFixed(2) + ' MB'
        }));
        setFiles([...files, ...newFiles]);
    };

    const handleFinalize = async () => {
        setLoading(true);
        // Simulation of profile submission
        await new Promise(r => setTimeout(r, 2000));
        setLoading(false);
        toast.success('Profile submitted for review!');
        onComplete();
    };

    return (
        <div className="space-y-8">
            <div className="text-center">
                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                    <LucideAward className="w-8 h-8" />
                </div>
                <h2 className="text-xl font-bold">Certifications & Awards</h2>
                <p className="text-sm text-muted-foreground mt-1">Upload proof of your expertise to build trust with students.</p>
            </div>

            <div className="space-y-4">
                <div className="p-10 border-2 border-dashed rounded-3xl bg-muted/20 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-muted/30 transition-all relative">
                    <input
                        type="file"
                        multiple
                        onChange={handleFileUpload}
                        className="absolute inset-0 opacity-0 cursor-pointer"
                    />
                    <LucideUpload className="w-10 h-10 text-muted-foreground mb-4" />
                    <p className="font-bold text-sm">Click or drag files to upload</p>
                    <p className="text-xs text-muted-foreground mt-1">PDF, JPG or PNG (Max 5MB per file)</p>
                </div>

                {files.length > 0 && (
                    <div className="space-y-2">
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest pl-1">Uploaded Files</p>
                        {files.map((f, i) => (
                            <div key={i} className="flex items-center justify-between p-3 bg-card border rounded-xl">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-primary/5 rounded-lg">
                                        <LucideFileText className="w-4 h-4 text-primary" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold truncate max-w-[200px]">{f.name}</p>
                                        <p className="text-[10px] text-muted-foreground">{f.size}</p>
                                    </div>
                                </div>
                                <LucideCheckCircle2 className="w-4 h-4 text-green-500" />
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="p-4 bg-yellow-50 border border-yellow-100 rounded-2xl flex items-start gap-3 mt-8">
                <div className="mt-0.5">💡</div>
                <p className="text-xs text-yellow-800 leading-relaxed font-medium">
                    Note: Your profile will be reviewed by our team manually. Usually takes 24-48 hours.
                    You can still browse the dashboard and set up availability in the meantime.
                </p>
            </div>

            <div className="flex gap-4 pt-4">
                <Button variant="ghost" onClick={onBack} className="flex-1">Back</Button>
                <Button onClick={handleFinalize} disabled={loading} className="flex-[2] py-6 rounded-xl font-bold shadow-lg shadow-primary/20">
                    {loading ? 'Submitting Profile...' : 'Finalize & Submit'}
                </Button>
            </div>
        </div>
    );
};

export default CertificationStep;
