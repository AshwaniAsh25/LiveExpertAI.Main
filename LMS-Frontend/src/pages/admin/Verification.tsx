import React, { useState, useEffect } from 'react';
import { LucideShield, LucideCheck, LucideX, LucideEye } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { toast } from 'react-hot-toast';

interface VerificationRequest {
    id: string;
    tutorName: string;
    email: string;
    phone: string;
    subject: string;
    experience: number;
    status: 'pending' | 'approved' | 'rejected';
    submittedDate: string;
    documents: string[];
}

// Initial state should be empty, to be fetched from API
import { api } from '@/utils/api';

const AdminVerification = () => {
    const [requests, setRequests] = useState<VerificationRequest[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');

    useEffect(() => {
        const fetchRequests = async () => {
            try {
                const response = await api.get('/Admin/tutors/pending');
                if (response.data.success) {
                    const mappedRequests = response.data.data.items.map((r: any) => ({
                        id: r.id,
                        tutorName: r.tutorName || 'N/A',
                        email: r.email || 'N/A',
                        phone: r.phone || 'N/A',
                        subject: r.subject || 'N/A',
                        experience: r.experience || 0,
                        status: r.status.toLowerCase() as any,
                        submittedDate: r.submittedDate,
                        documents: r.resumeUrl ? [r.resumeUrl] : []
                    }));
                    setRequests(mappedRequests);
                }
            } catch (error) {
                toast.error('Failed to fetch verification requests');
            } finally {
                setIsLoading(false);
            }
        };
        fetchRequests();
    }, []);

    const filteredRequests = requests.filter(r => filterStatus === 'all' || r.status === filterStatus);

    const handleApprove = async (id: string) => {
        try {
            const res = await api.put(`/Admin/tutors/${id}/approve`);
            if (res.data.success) {
                setRequests(requests.filter(req => req.id !== id));
                toast.success('Tutor approved successfully');
            }
        } catch (err) {
            toast.error("Failed to approve tutor");
        }
    };

    const handleReject = async (id: string, reason: string = "No reason provided") => { // Added default reason for existing calls
        try {
            const res = await api.put(`/Admin/tutors/${id}/reject`, { reason });
            if (res.data.success) {
                setRequests(requests.filter(req => req.id !== id));
                toast.success('Tutor application rejected');
            }
        } catch (err) {
            toast.error("Failed to reject tutor");
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'pending': return 'bg-yellow-100 text-yellow-700';
            case 'approved': return 'bg-green-100 text-green-700';
            case 'rejected': return 'bg-red-100 text-red-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold">Tutor Verification</h1>
                <p className="text-muted-foreground text-sm mt-1">
                    Review and approve tutor applications
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-3xl p-6">
                    <p className="text-sm opacity-90 mb-2">Total Requests</p>
                    <p className="text-4xl font-bold">{requests.length}</p>
                </div>
                <div className="bg-gradient-to-br from-yellow-500 to-yellow-600 text-white rounded-3xl p-6">
                    <p className="text-sm opacity-90 mb-2">Pending</p>
                    <p className="text-4xl font-bold">{requests.filter(r => r.status === 'pending').length}</p>
                </div>
                <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-3xl p-6">
                    <p className="text-sm opacity-90 mb-2">Approved</p>
                    <p className="text-4xl font-bold">{requests.filter(r => r.status === 'approved').length}</p>
                </div>
                <div className="bg-gradient-to-br from-red-500 to-red-600 text-white rounded-3xl p-6">
                    <p className="text-sm opacity-90 mb-2">Rejected</p>
                    <p className="text-4xl font-bold">{requests.filter(r => r.status === 'rejected').length}</p>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-card border rounded-[32px] p-6">
                <div className="flex items-center gap-4">
                    <LucideShield className="w-5 h-5 text-muted-foreground" />
                    <div className="flex bg-gray-100 p-1 rounded-lg">
                        {(['pending', 'approved', 'rejected', 'all'] as const).map((status) => (
                            <button
                                key={status}
                                onClick={() => setFilterStatus(status)}
                                className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${filterStatus === status
                                    ? 'bg-white text-blue-600 shadow-sm'
                                    : 'text-gray-500 hover:text-gray-700'
                                    }`}
                            >
                                {status.charAt(0).toUpperCase() + status.slice(1)}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Verification Requests */}
            <div className="space-y-4">
                {filteredRequests.map((request) => (
                    <div key={request.id} className="bg-card border rounded-[32px] p-6">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-3">
                                    <span className="text-sm font-bold text-muted-foreground">#{request.id}</span>
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(request.status)}`}>
                                        {request.status.toUpperCase()}
                                    </span>
                                </div>

                                <h3 className="font-bold text-lg mb-2">{request.tutorName}</h3>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                    <div>
                                        <p className="text-muted-foreground">Email</p>
                                        <p className="font-medium">{request.email}</p>
                                    </div>
                                    <div>
                                        <p className="text-muted-foreground">Phone</p>
                                        <p className="font-medium">{request.phone}</p>
                                    </div>
                                    <div>
                                        <p className="text-muted-foreground">Subject</p>
                                        <p className="font-medium">{request.subject}</p>
                                    </div>
                                    <div>
                                        <p className="text-muted-foreground">Experience</p>
                                        <p className="font-medium">{request.experience} years</p>
                                    </div>
                                    <div>
                                        <p className="text-muted-foreground">Submitted</p>
                                        <p className="font-medium">{new Date(request.submittedDate).toLocaleDateString()}</p>
                                    </div>
                                    <div>
                                        <p className="text-muted-foreground">Documents</p>
                                        <p className="font-medium">{request.documents.length} uploaded</p>
                                    </div>
                                </div>
                            </div>

                            {request.status === 'pending' && (
                                <div className="flex items-center gap-2">
                                    <Button
                                        onClick={() => handleApprove(request.id)}
                                        className="rounded-2xl bg-green-600 hover:bg-green-700"
                                    >
                                        <LucideCheck className="w-4 h-4 mr-2" /> Approve
                                    </Button>
                                    <Button
                                        onClick={() => {
                                            const reason = prompt("Enter rejection reason:");
                                            if (reason) handleReject(request.id, reason);
                                        }}
                                        variant="outline"
                                        className="rounded-2xl border-red-600 text-red-600 hover:bg-red-50"
                                    >
                                        <LucideX className="w-4 h-4 mr-2" /> Reject
                                    </Button>
                                </div>
                            )}
                        </div>
                    </div>
                ))}

                {filteredRequests.length === 0 && (
                    <div className="bg-card border rounded-[32px] p-20 text-center">
                        <LucideShield className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                        <h3 className="text-lg font-bold mb-2">No verification requests</h3>
                        <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                            {filterStatus === 'all'
                                ? "No verification requests to show."
                                : `No ${filterStatus} verification requests.`}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default AdminVerification;
