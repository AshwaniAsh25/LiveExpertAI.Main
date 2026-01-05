import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    LucidePlus,
    LucideSearch,
    LucideAlertCircle,
    LucideMessageSquare,
    LucidePaperclip,
    LucideX,
    LucideClock,
    LucideCheckCircle2,
    LucideAlertTriangle
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-hot-toast';

const disputeSchema = z.object({
    type: z.string().min(1, 'Please select a dispute type'),
    relatedTo: z.string().min(1, 'Please select related item'),
    subject: z.string().min(5, 'Subject must be at least 5 characters'),
    description: z.string().min(20, 'Description must be at least 20 characters'),
});

type DisputeForm = z.infer<typeof disputeSchema>;

// Mock disputes data
const mockDisputes = [
    {
        id: 'D001',
        type: 'Payment Issue',
        subject: 'Credits not refunded after session cancellation',
        description: 'I cancelled a session 24 hours in advance but did not receive my credits back.',
        status: 'open',
        createdAt: '2026-01-02T10:30:00',
        relatedSession: 'Session #12345',
        priority: 'high',
        responses: 2,
    },
    {
        id: 'D002',
        type: 'Session Quality',
        subject: 'Tutor did not show up for scheduled session',
        description: 'The tutor was 30 minutes late and then ended the session early.',
        status: 'in-progress',
        createdAt: '2026-01-01T14:00:00',
        relatedSession: 'Session #12340',
        priority: 'critical',
        responses: 5,
        adminResponse: 'We are investigating this matter. Please allow 24-48 hours.',
    },
    {
        id: 'D003',
        type: 'Technical Issue',
        subject: 'Video call quality was very poor',
        description: 'The video kept freezing and audio was cutting out throughout the session.',
        status: 'resolved',
        createdAt: '2025-12-30T09:15:00',
        relatedSession: 'Session #12330',
        priority: 'medium',
        responses: 3,
        resolution: 'Credits have been refunded. We apologize for the inconvenience.',
    },
];

const Disputes = () => {
    const [disputes] = useState(mockDisputes);
    const [activeTab, setActiveTab] = useState<'open' | 'in-progress' | 'resolved'>('open');
    const [searchQuery, setSearchQuery] = useState('');
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [selectedDispute, setSelectedDispute] = useState<any>(null);

    const filteredDisputes = disputes.filter(dispute => {
        const matchesTab = dispute.status === activeTab;
        const matchesSearch = dispute.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
            dispute.id.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesTab && matchesSearch;
    });

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'open': return 'bg-orange-100 text-orange-600';
            case 'in-progress': return 'bg-blue-100 text-blue-600';
            case 'resolved': return 'bg-green-100 text-green-600';
            default: return 'bg-gray-100 text-gray-600';
        }
    };

    const getPriorityColor = (priority: string) => {
        switch (priority) {
            case 'critical': return 'bg-red-100 text-red-600';
            case 'high': return 'bg-orange-100 text-orange-600';
            case 'medium': return 'bg-yellow-100 text-yellow-600';
            case 'low': return 'bg-gray-100 text-gray-600';
            default: return 'bg-gray-100 text-gray-600';
        }
    };

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Disputes</h1>
                    <p className="text-muted-foreground text-sm mt-1">
                        Manage and track your dispute cases
                    </p>
                </div>
                <Button
                    onClick={() => setShowCreateModal(true)}
                    className="rounded-2xl px-6 py-6 font-bold shadow-lg shadow-primary/20"
                >
                    <LucidePlus className="w-5 h-5 mr-2" /> Create Dispute
                </Button>
            </div>

            {/* Tabs & Search */}
            <div className="bg-card border rounded-[32px] p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex gap-2">
                        <button
                            onClick={() => setActiveTab('open')}
                            className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'open'
                                    ? 'bg-primary text-white shadow-md'
                                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                                }`}
                        >
                            Open ({disputes.filter(d => d.status === 'open').length})
                        </button>
                        <button
                            onClick={() => setActiveTab('in-progress')}
                            className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'in-progress'
                                    ? 'bg-primary text-white shadow-md'
                                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                                }`}
                        >
                            In Progress ({disputes.filter(d => d.status === 'in-progress').length})
                        </button>
                        <button
                            onClick={() => setActiveTab('resolved')}
                            className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'resolved'
                                    ? 'bg-primary text-white shadow-md'
                                    : 'bg-muted text-muted-foreground hover:bg-muted/80'
                                }`}
                        >
                            Resolved ({disputes.filter(d => d.status === 'resolved').length})
                        </button>
                    </div>

                    <div className="relative">
                        <LucideSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search disputes..."
                            className="pl-10 pr-4 py-2 bg-muted/50 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 w-64"
                        />
                    </div>
                </div>
            </div>

            {/* Disputes List */}
            <div className="space-y-4">
                {filteredDisputes.map((dispute) => (
                    <DisputeCard
                        key={dispute.id}
                        dispute={dispute}
                        onClick={() => setSelectedDispute(dispute)}
                        getStatusColor={getStatusColor}
                        getPriorityColor={getPriorityColor}
                    />
                ))}

                {filteredDisputes.length === 0 && (
                    <div className="bg-card border rounded-[32px] p-20 text-center">
                        <LucideAlertCircle className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                        <h3 className="text-lg font-bold mb-2">No disputes found</h3>
                        <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                            {activeTab === 'open' && "You don't have any open disputes."}
                            {activeTab === 'in-progress' && "No disputes are currently being processed."}
                            {activeTab === 'resolved' && "No resolved disputes to show."}
                        </p>
                    </div>
                )}
            </div>

            {/* Create Dispute Modal */}
            {showCreateModal && (
                <CreateDisputeModal onClose={() => setShowCreateModal(false)} />
            )}

            {/* Dispute Details Modal */}
            {selectedDispute && (
                <DisputeDetailsModal
                    dispute={selectedDispute}
                    onClose={() => setSelectedDispute(null)}
                    getStatusColor={getStatusColor}
                    getPriorityColor={getPriorityColor}
                />
            )}
        </div>
    );
};

// Dispute Card Component
const DisputeCard = ({ dispute, onClick, getStatusColor, getPriorityColor }: any) => {
    const formatDate = (date: string) => {
        return new Date(date).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={onClick}
            className="bg-card border rounded-[32px] p-6 hover:shadow-lg transition-all cursor-pointer group"
        >
            <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                        <span className="text-sm font-bold text-muted-foreground">#{dispute.id}</span>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(dispute.status)}`}>
                            {dispute.status.replace('-', ' ').toUpperCase()}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getPriorityColor(dispute.priority)}`}>
                            {dispute.priority.toUpperCase()}
                        </span>
                    </div>

                    <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
                        {dispute.subject}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                        {dispute.description}
                    </p>

                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                            <LucideClock className="w-3 h-3" />
                            {formatDate(dispute.createdAt)}
                        </span>
                        <span>•</span>
                        <span>{dispute.type}</span>
                        <span>•</span>
                        <span>{dispute.relatedSession}</span>
                        {dispute.responses > 0 && (
                            <>
                                <span>•</span>
                                <span className="flex items-center gap-1">
                                    <LucideMessageSquare className="w-3 h-3" />
                                    {dispute.responses} responses
                                </span>
                            </>
                        )}
                    </div>
                </div>

                <div className="shrink-0">
                    {dispute.status === 'open' && (
                        <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center">
                            <LucideAlertCircle className="w-6 h-6 text-orange-600" />
                        </div>
                    )}
                    {dispute.status === 'in-progress' && (
                        <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center">
                            <LucideClock className="w-6 h-6 text-blue-600" />
                        </div>
                    )}
                    {dispute.status === 'resolved' && (
                        <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                            <LucideCheckCircle2 className="w-6 h-6 text-green-600" />
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

// Create Dispute Modal
const CreateDisputeModal = ({ onClose }: any) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<DisputeForm>({
        resolver: zodResolver(disputeSchema),
    });

    const onSubmit = async (data: DisputeForm) => {
        try {
            // TODO: API call
            await new Promise(resolve => setTimeout(resolve, 1500));

            toast.success('Dispute created successfully!');
            onClose();
        } catch (error) {
            toast.error('Failed to create dispute');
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
                        <h2 className="text-2xl font-bold">Create New Dispute</h2>
                        <button onClick={onClose} className="p-2 hover:bg-muted rounded-full">
                            <LucideX className="w-5 h-5" />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        {/* Dispute Type */}
                        <div>
                            <label className="block text-sm font-bold mb-2">Dispute Type *</label>
                            <select
                                {...register('type')}
                                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                            >
                                <option value="">Select Type</option>
                                <option value="payment">Payment Issue</option>
                                <option value="session-quality">Session Quality</option>
                                <option value="behavior">Inappropriate Behavior</option>
                                <option value="technical">Technical Issue</option>
                                <option value="other">Other</option>
                            </select>
                            {errors.type && <p className="text-red-500 text-xs mt-1">{errors.type.message}</p>}
                        </div>

                        {/* Related To */}
                        <div>
                            <label className="block text-sm font-bold mb-2">Related To *</label>
                            <select
                                {...register('relatedTo')}
                                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                            >
                                <option value="">Select Session/Payment</option>
                                <option value="session-12345">Session #12345 - React Basics</option>
                                <option value="session-12344">Session #12344 - JavaScript Advanced</option>
                                <option value="payment-5678">Payment #5678 - Credit Purchase</option>
                            </select>
                            {errors.relatedTo && <p className="text-red-500 text-xs mt-1">{errors.relatedTo.message}</p>}
                        </div>

                        {/* Subject */}
                        <div>
                            <label className="block text-sm font-bold mb-2">Subject *</label>
                            <input
                                {...register('subject')}
                                placeholder="Brief description of the issue"
                                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                            />
                            {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>}
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm font-bold mb-2">Description *</label>
                            <textarea
                                {...register('description')}
                                rows={6}
                                placeholder="Provide detailed information about the dispute..."
                                className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all resize-none"
                            />
                            {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
                        </div>

                        {/* Attachments */}
                        <div>
                            <label className="block text-sm font-bold mb-2">Attachments (Optional)</label>
                            <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center hover:border-primary transition-colors cursor-pointer">
                                <LucidePaperclip className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                                <p className="text-sm text-muted-foreground">
                                    Click to upload or drag and drop
                                </p>
                                <p className="text-xs text-muted-foreground mt-1">
                                    PDF, PNG, JPG up to 10MB
                                </p>
                            </div>
                        </div>

                        {/* Buttons */}
                        <div className="flex gap-4 pt-6 border-t">
                            <Button
                                type="button"
                                variant="outline"
                                onClick={onClose}
                                className="flex-1 rounded-2xl py-6"
                            >
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                className="flex-1 rounded-2xl py-6 font-bold shadow-lg shadow-primary/20"
                            >
                                Submit Dispute
                            </Button>
                        </div>
                    </form>
                </div>
            </motion.div>
        </>
    );
};

// Dispute Details Modal
const DisputeDetailsModal = ({ dispute, onClose, getStatusColor, getPriorityColor }: any) => {
    const [response, setResponse] = useState('');

    const handleAddResponse = () => {
        if (!response.trim()) {
            toast.error('Please enter a response');
            return;
        }
        toast.success('Response added!');
        setResponse('');
    };

    return (
        <>
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" onClick={onClose} />
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="fixed inset-0 flex items-center justify-center z-50 p-6"
            >
                <div className="bg-white rounded-[40px] p-10 max-w-3xl w-full shadow-2xl max-h-[90vh] overflow-y-auto">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-2xl font-bold mb-2">Dispute #{dispute.id}</h2>
                            <div className="flex items-center gap-2">
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(dispute.status)}`}>
                                    {dispute.status.replace('-', ' ').toUpperCase()}
                                </span>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${getPriorityColor(dispute.priority)}`}>
                                    {dispute.priority.toUpperCase()} PRIORITY
                                </span>
                            </div>
                        </div>
                        <button onClick={onClose} className="p-2 hover:bg-muted rounded-full">
                            <LucideX className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="space-y-6">
                        {/* Dispute Info */}
                        <div className="bg-muted/30 rounded-3xl p-6">
                            <h3 className="font-bold mb-2">{dispute.subject}</h3>
                            <p className="text-sm text-muted-foreground mb-4">{dispute.description}</p>
                            <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                                <span>Type: {dispute.type}</span>
                                <span>•</span>
                                <span>Related: {dispute.relatedSession}</span>
                                <span>•</span>
                                <span>Created: {new Date(dispute.createdAt).toLocaleDateString()}</span>
                            </div>
                        </div>

                        {/* Admin Response */}
                        {dispute.adminResponse && (
                            <div className="bg-blue-50 border border-blue-100 rounded-3xl p-6">
                                <div className="flex items-start gap-3">
                                    <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center shrink-0">
                                        <span className="text-white font-bold text-sm">A</span>
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-bold text-sm mb-1">Admin Response</p>
                                        <p className="text-sm">{dispute.adminResponse}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Resolution */}
                        {dispute.resolution && (
                            <div className="bg-green-50 border border-green-100 rounded-3xl p-6">
                                <div className="flex items-start gap-3">
                                    <LucideCheckCircle2 className="w-6 h-6 text-green-600 shrink-0" />
                                    <div className="flex-1">
                                        <p className="font-bold text-sm mb-1 text-green-900">Resolution</p>
                                        <p className="text-sm text-green-800">{dispute.resolution}</p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Add Response */}
                        {dispute.status !== 'resolved' && (
                            <div>
                                <label className="block text-sm font-bold mb-2">Add Response</label>
                                <textarea
                                    value={response}
                                    onChange={(e) => setResponse(e.target.value)}
                                    rows={4}
                                    placeholder="Type your response..."
                                    className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all resize-none"
                                />
                                <div className="flex gap-3 mt-3">
                                    <Button
                                        onClick={handleAddResponse}
                                        className="rounded-2xl"
                                    >
                                        <LucideMessageSquare className="w-4 h-4 mr-2" /> Add Response
                                    </Button>
                                    <Button variant="outline" className="rounded-2xl">
                                        <LucidePaperclip className="w-4 h-4 mr-2" /> Attach File
                                    </Button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </motion.div>
        </>
    );
};

export default Disputes;
