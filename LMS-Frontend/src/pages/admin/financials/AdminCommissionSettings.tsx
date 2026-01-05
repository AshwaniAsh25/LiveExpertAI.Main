import React, { useState } from "react";
import { motion } from "framer-motion";
import { LucideSettings, LucidePercent, LucideCheckCircle2, LucideInfo } from "lucide-react";
import { Button } from "@/components/common/Button";
import { toast } from "react-hot-toast";

const types = [
    { id: "none", label: "No commission", desc: "No fees charged on bookings" },
    { id: "fixed", label: "Fixed commission", desc: "Flat fee per session" },
    { id: "percentage", label: "Percentage commission", desc: "Share based on booking value" }
];

export default function AdminCommissionSettings() {
    const [commissionType, setCommissionType] = useState("percentage");
    const [commissionValue, setCommissionValue] = useState("10");
    const [isSaving, setIsSaving] = useState(false);

    const handleSave = async () => {
        setIsSaving(true);
        // Simulate API call
        await new Promise(r => setTimeout(r, 1000));
        setIsSaving(false);
        toast.success("Commission settings updated successfully");
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
        >
            <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-primary/10 text-primary rounded-xl">
                    <LucideSettings className="w-6 h-6" />
                </div>
                <div>
                    <h2 className="text-2xl font-bold">Commission settings</h2>
                    <p className="text-sm text-muted-foreground">Configure how the platform earns from successful bookings.</p>
                </div>
            </div>

            <div className="bg-card border rounded-[32px] p-8 md:p-10 shadow-sm space-y-10">
                <div className="space-y-6">
                    <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
                        Select Commission Type
                    </label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {types.map((type) => (
                            <button
                                key={type.id}
                                onClick={() => setCommissionType(type.id)}
                                className={`flex flex-col items-start gap-2 px-6 py-6 rounded-2xl border transition-all text-left ${commissionType === type.id
                                        ? "bg-primary/5 border-primary shadow-sm ring-1 ring-primary/20"
                                        : "bg-muted/30 border-transparent hover:border-border"
                                    }`}
                            >
                                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${commissionType === type.id ? "border-primary bg-primary" : "border-muted-foreground/30 bg-background"
                                    }`}>
                                    {commissionType === type.id && <div className="w-2.5 h-2.5 rounded-full bg-white shadow-sm" />}
                                </div>
                                <div>
                                    <p className={`font-bold text-sm ${commissionType === type.id ? "text-foreground" : "text-muted-foreground"}`}>
                                        {type.label}
                                    </p>
                                    <p className="text-[10px] text-muted-foreground mt-1 leading-relaxed">
                                        {type.desc}
                                    </p>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>

                {commissionType !== 'none' && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        className="bg-muted/30 rounded-3xl p-8 space-y-6 border"
                    >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                            <div className="space-y-1">
                                <h3 className="text-lg font-bold">
                                    {commissionType === 'fixed' ? 'Fixed Fee Amount' : 'Commission Percentage'}
                                </h3>
                                <p className="text-xs text-muted-foreground max-w-sm">
                                    Set the global {commissionType === 'fixed' ? 'amount' : 'percentage'} that will be automatically deducted from tutor earnings.
                                </p>
                            </div>

                            <div className="relative group w-full md:w-64">
                                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-muted-foreground font-bold">
                                    {commissionType === 'percentage' ? (
                                        <LucidePercent className="w-4 h-4" />
                                    ) : (
                                        <span className="text-sm">₹</span>
                                    )}
                                </div>
                                <input
                                    type="number"
                                    className="w-full bg-background border rounded-2xl pl-10 pr-4 py-4 text-lg font-bold focus:ring-2 focus:ring-primary/20 outline-none transition-all shadow-inner"
                                    value={commissionValue}
                                    onChange={(e) => setCommissionValue(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="flex items-start gap-3 p-4 bg-blue-50/50 border border-blue-100 rounded-2xl">
                            <LucideInfo className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                            <p className="text-[11px] text-blue-800 leading-relaxed font-medium">
                                This setting will apply to all future bookings. Existing bookings or ongoing trial sessions will not be affected by this change.
                            </p>
                        </div>
                    </motion.div>
                )}

                <div className="flex items-center justify-between pt-4 border-t border-border/50">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground font-medium">
                        <LucideCheckCircle2 className="w-4 h-4 text-green-500" />
                        Autosave disabled. Please click save to apply changes.
                    </div>
                    <Button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="px-10 py-6 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20"
                    >
                        {isSaving ? 'Saving...' : 'Save settings'}
                    </Button>
                </div>
            </div>
        </motion.div>
    );
}
