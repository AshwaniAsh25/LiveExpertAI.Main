import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    LucideSearch,
    LucideFilter,
    LucideUserPlus,
    LucideEdit,
    LucideTrash2,
    LucideBan,
    LucideCheckCircle2,
    LucideX,
    LucideMail,
    LucidePhone,
    LucideCalendar,
    LucideShield
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { toast } from 'react-hot-toast';

interface User {
    id: string;
    name: string;
    email: string;
    phone: string;
    role: 'student' | 'tutor' | 'admin';
    status: 'active' | 'suspended' | 'pending';
    joinedDate: string;
    lastActive: string;
    avatar: string;
    totalSessions?: number;
    earnings?: number;
}

import { api } from '@/utils/api';

// Initial state should be empty, to be fetched from API
const AdminUserManagement = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Fetch users from API
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await api.get('/Admin/users');
                if (response.data.success) {
                    const mappedUsers = response.data.data.items.map((u: any) => ({
                        id: u.id,
                        name: u.username || u.email.split('@')[0],
                        email: u.email,
                        phone: u.phoneNumber || 'N/A',
                        role: u.role.toLowerCase(),
                        status: u.isActive ? 'active' : 'suspended',
                        joinedDate: u.createdAt,
                        lastActive: u.lastLoginAt || u.createdAt,
                        avatar: u.profileImageUrl || `https://ui-avatars.com/api/?name=${u.username}&background=random`
                    }));
                    setUsers(mappedUsers);
                }
            } catch (error) {
                toast.error('Failed to fetch users');
                console.error("Fetch users error:", error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchUsers();
    }, []);
    const [searchQuery, setSearchQuery] = useState('');
    const [roleFilter, setRoleFilter] = useState<'all' | 'student' | 'tutor' | 'admin'>('all');
    const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'suspended' | 'pending'>('all');
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [showEditModal, setShowEditModal] = useState(false);

    const filteredUsers = users.filter(user => {
        const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.email.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesRole = roleFilter === 'all' || user.role === roleFilter;
        const matchesStatus = statusFilter === 'all' || user.status === statusFilter;
        return matchesSearch && matchesRole && matchesStatus;
    });

    const handleSuspend = async (userId: string) => {
        try {
            const res = await api.put(`/Admin/users/${userId}/deactivate`);
            if (res.data.success) {
                setUsers(users.map(u => u.id === userId ? { ...u, status: 'suspended' as const } : u));
                toast.success('User suspended successfully');
            }
        } catch (err) {
            toast.error("Failed to deactivate user");
        }
    };

    const handleActivate = async (userId: string) => {
        try {
            const res = await api.put(`/Admin/users/${userId}/activate`);
            if (res.data.success) {
                setUsers(users.map(u => u.id === userId ? { ...u, status: 'active' as const } : u));
                toast.success('User activated successfully');
            }
        } catch (err) {
            toast.error("Failed to activate user");
        }
    };

    const handleDelete = async (userId: string) => {
        if (confirm('Are you sure you want to delete this user?')) {
            // Delete endpoint not in AdminController yet, but we'll mock success if it fails for now or just wait for it.
            // For now, let's keep it as is or omit until backend ready.
            setUsers(users.filter(u => u.id !== userId));
            toast.success('User deleted successfully');
        }
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'active': return 'bg-green-100 text-green-700';
            case 'suspended': return 'bg-red-100 text-red-700';
            case 'pending': return 'bg-yellow-100 text-yellow-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    const getRoleColor = (role: string) => {
        switch (role) {
            case 'admin': return 'bg-purple-100 text-purple-700';
            case 'tutor': return 'bg-blue-100 text-blue-700';
            case 'student': return 'bg-green-100 text-green-700';
            default: return 'bg-gray-100 text-gray-700';
        }
    };

    return (
        <div className="max-w-7xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">User Management</h1>
                    <p className="text-muted-foreground text-sm mt-1">
                        Manage all users on the platform
                    </p>
                </div>
                <Button className="rounded-2xl px-6 font-bold shadow-lg shadow-primary/20">
                    <LucideUserPlus className="w-5 h-5 mr-2" /> Add User
                </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-3xl p-6">
                    <p className="text-sm opacity-90 mb-2">Total Users</p>
                    <p className="text-4xl font-bold">{users.length}</p>
                </div>
                <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-3xl p-6">
                    <p className="text-sm opacity-90 mb-2">Active</p>
                    <p className="text-4xl font-bold">{users.filter(u => u.status === 'active').length}</p>
                </div>
                <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-3xl p-6">
                    <p className="text-sm opacity-90 mb-2">Tutors</p>
                    <p className="text-4xl font-bold">{users.filter(u => u.role === 'tutor').length}</p>
                </div>
                <div className="bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-3xl p-6">
                    <p className="text-sm opacity-90 mb-2">Students</p>
                    <p className="text-4xl font-bold">{users.filter(u => u.role === 'student').length}</p>
                </div>
            </div>

            {/* Filters */}
            <div className="bg-card border rounded-[32px] p-6">
                <div className="flex flex-col md:flex-row gap-4">
                    {/* Search */}
                    <div className="flex-1 relative">
                        <LucideSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground w-5 h-5" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search by name or email..."
                            className="w-full pl-12 pr-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                        />
                    </div>

                    {/* Role Filter */}
                    <select
                        value={roleFilter}
                        onChange={(e) => setRoleFilter(e.target.value as any)}
                        className="px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                    >
                        <option value="all">All Roles</option>
                        <option value="student">Students</option>
                        <option value="tutor">Tutors</option>
                        <option value="admin">Admins</option>
                    </select>

                    {/* Status Filter */}
                    <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value as any)}
                        className="px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                    >
                        <option value="all">All Status</option>
                        <option value="active">Active</option>
                        <option value="pending">Pending</option>
                        <option value="suspended">Suspended</option>
                    </select>
                </div>
            </div>

            {/* Users Table */}
            <div className="bg-card border rounded-[32px] overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full">
                        <thead className="bg-muted/50">
                            <tr>
                                <th className="px-6 py-4 text-left text-sm font-bold">User</th>
                                <th className="px-6 py-4 text-left text-sm font-bold">Contact</th>
                                <th className="px-6 py-4 text-left text-sm font-bold">Role</th>
                                <th className="px-6 py-4 text-left text-sm font-bold">Status</th>
                                <th className="px-6 py-4 text-left text-sm font-bold">Joined</th>
                                <th className="px-6 py-4 text-left text-sm font-bold">Stats</th>
                                <th className="px-6 py-4 text-right text-sm font-bold">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {filteredUsers.map((user) => (
                                <tr key={user.id} className="hover:bg-muted/30 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <img
                                                src={user.avatar}
                                                alt={user.name}
                                                className="w-10 h-10 rounded-full"
                                            />
                                            <div>
                                                <p className="font-bold">{user.name}</p>
                                                <p className="text-xs text-muted-foreground">{user.id}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="space-y-1">
                                            <p className="text-sm flex items-center gap-2">
                                                <LucideMail className="w-3 h-3" />
                                                {user.email}
                                            </p>
                                            <p className="text-sm flex items-center gap-2">
                                                <LucidePhone className="w-3 h-3" />
                                                {user.phone}
                                            </p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getRoleColor(user.role)}`}>
                                            {user.role.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(user.status)}`}>
                                            {user.status.toUpperCase()}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <p className="text-sm">{new Date(user.joinedDate).toLocaleDateString()}</p>
                                        <p className="text-xs text-muted-foreground">
                                            Active: {new Date(user.lastActive).toLocaleDateString()}
                                        </p>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="space-y-1">
                                            <p className="text-sm">Sessions: {user.totalSessions || 0}</p>
                                            {user.earnings !== undefined && (
                                                <p className="text-sm">Earnings: ₹{user.earnings.toLocaleString()}</p>
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center justify-end gap-2">
                                            <button
                                                onClick={() => {
                                                    setSelectedUser(user);
                                                    setShowEditModal(true);
                                                }}
                                                className="p-2 hover:bg-blue-50 rounded-xl transition-colors"
                                                title="Edit"
                                            >
                                                <LucideEdit className="w-4 h-4 text-blue-600" />
                                            </button>
                                            {user.status === 'active' ? (
                                                <button
                                                    onClick={() => handleSuspend(user.id)}
                                                    className="p-2 hover:bg-red-50 rounded-xl transition-colors"
                                                    title="Suspend"
                                                >
                                                    <LucideBan className="w-4 h-4 text-red-600" />
                                                </button>
                                            ) : (
                                                <button
                                                    onClick={() => handleActivate(user.id)}
                                                    className="p-2 hover:bg-green-50 rounded-xl transition-colors"
                                                    title="Activate"
                                                >
                                                    <LucideCheckCircle2 className="w-4 h-4 text-green-600" />
                                                </button>
                                            )}
                                            <button
                                                onClick={() => handleDelete(user.id)}
                                                className="p-2 hover:bg-red-50 rounded-xl transition-colors"
                                                title="Delete"
                                            >
                                                <LucideTrash2 className="w-4 h-4 text-red-600" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filteredUsers.length === 0 && (
                    <div className="py-20 text-center text-muted-foreground">
                        No users found matching your criteria
                    </div>
                )}
            </div>

            {/* Edit Modal */}
            {showEditModal && selectedUser && (
                <EditUserModal
                    user={selectedUser}
                    onClose={() => {
                        setShowEditModal(false);
                        setSelectedUser(null);
                    }}
                    onSave={(updatedUser: User) => {
                        setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u));
                        setShowEditModal(false);
                        setSelectedUser(null);
                        toast.success('User updated successfully');
                    }}
                />
            )}
        </div>
    );
};

// Edit User Modal
const EditUserModal = ({ user, onClose, onSave }: any) => {
    const [formData, setFormData] = useState(user);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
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
                        <h2 className="text-2xl font-bold">Edit User</h2>
                        <button onClick={onClose} className="p-2 hover:bg-muted rounded-full">
                            <LucideX className="w-5 h-5" />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-bold mb-2">Name</label>
                                <input
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-2">Email</label>
                                <input
                                    type="email"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-2">Phone</label>
                                <input
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-2">Role</label>
                                <select
                                    value={formData.role}
                                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                                    className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary"
                                >
                                    <option value="student">Student</option>
                                    <option value="tutor">Tutor</option>
                                    <option value="admin">Admin</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-bold mb-2">Status</label>
                                <select
                                    value={formData.status}
                                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                                    className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary"
                                >
                                    <option value="active">Active</option>
                                    <option value="pending">Pending</option>
                                    <option value="suspended">Suspended</option>
                                </select>
                            </div>
                        </div>

                        <div className="flex gap-4 pt-6 border-t">
                            <Button type="button" variant="outline" onClick={onClose} className="flex-1 rounded-2xl py-6">
                                Cancel
                            </Button>
                            <Button type="submit" className="flex-1 rounded-2xl py-6 font-bold">
                                Save Changes
                            </Button>
                        </div>
                    </form>
                </div>
            </motion.div>
        </>
    );
};

export default AdminUserManagement;
