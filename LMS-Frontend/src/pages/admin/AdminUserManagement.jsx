import React, { useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import {
    LuDownload,
    LuPlus,
    LuChevronDown,
    LuExternalLink,
    LuMail,
    LuSearch
} from "react-icons/lu";

export default function AdminUserManagement() {
    const [searchParams] = useSearchParams();
    const initialRoleFilter = searchParams.get("role") || "All";

    const [roleFilter, setRoleFilter] = useState(initialRoleFilter.charAt(0).toUpperCase() + initialRoleFilter.slice(1));
    const [searchTerm, setSearchTerm] = useState("");
    const [sortOrder, setSortOrder] = useState("Desc");

    // Mock Data
    const users = [
        {
            id: 179,
            name: "Test Test",
            email: "test@test.com",
            phone: "123456789",
            date: "December 18, 2025",
            role: "Tutor",
            emailStatus: "verified"
        },
        {
            id: 176,
            name: "SRINATH BOOSA",
            email: "boosasrinath@gmail.com",
            phone: "8790807025",
            date: "December 16, 2025",
            role: "Tutor",
            emailStatus: "verified"
        },
        {
            id: 174,
            name: "Naresh Vangari",
            email: "naresh.vangari@gmail.com",
            phone: "8333870252",
            date: "December 14, 2025",
            role: "Tutor",
            emailStatus: "verified"
        },
        {
            id: 170,
            name: "Apple Scribd",
            email: "apple.scribd001@gmail.com",
            phone: "918097942875",
            date: "December 11, 2025",
            role: "Tutor",
            emailStatus: "verified"
        },
        {
            id: 169,
            name: "Venkata Bandi",
            email: "venkatabandi1@gmail.com",
            phone: "9959225941",
            date: "December 10, 2025",
            role: "Tutor",
            emailStatus: "verified"
        }
    ];

    const filteredUsers = users.filter(u => {
        const matchesRole = roleFilter === "All" || u.role.toLowerCase() === roleFilter.toLowerCase();
        const matchesSearch = u.name.toLowerCase().includes(searchTerm.toLowerCase()) || u.email.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesRole && matchesSearch;
    });

    return (
        <div className="animate-in fade-in duration-500">
            {/* Breadcrumb */}
            <div className="flex items-center gap-2 text-sm text-gray-400 mb-6">
                <Link to="/admin/dashboard" className="hover:text-gray-600 transition-colors">Insights</Link>
                <span>/</span>
                <span className="text-gray-600 font-medium">Users</span>
            </div>

            {/* Header Title */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-800">All users ({filteredUsers.length})</h1>
            </div>

            {/* Action Bar */}
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 mb-8">
                <div className="flex items-center gap-4">
                    <button className="flex items-center gap-2 bg-[#2e524a] text-white px-10 py-3.5 rounded-xl font-bold hover:bg-[#24413b] transition-all shadow-sm">
                        Export
                    </button>
                    <button className="flex items-center gap-2 bg-[#2e524a] text-white px-8 py-3.5 rounded-xl font-bold hover:bg-[#24413b] transition-all shadow-sm">
                        Add new user <LuPlus size={20} />
                    </button>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                    <div className="relative group min-w-[140px]">
                        <select className="w-full bg-[#f8f9fa] border-none rounded-2xl px-5 py-3 text-[13px] font-semibold text-gray-600 outline-none appearance-none cursor-pointer">
                            <option>All users</option>
                            <option>Verified</option>
                            <option>Unverified</option>
                        </select>
                        <LuChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                    </div>

                    <div className="relative group">
                        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400">
                            <LuSearch size={18} />
                        </div>
                        <input
                            type="text"
                            placeholder="Search user..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-[#f8f9fa] border-none pl-11 pr-5 py-3 rounded-2xl text-[13px] text-gray-600 focus:outline-none focus:bg-gray-100 transition-all w-full sm:w-64 font-medium"
                        />
                    </div>

                    <div className="relative group min-w-[120px]">
                        <select
                            className="w-full bg-[#f8f9fa] border-none rounded-2xl px-5 py-3 text-[13px] font-semibold text-gray-600 outline-none appearance-none cursor-pointer uppercase tracking-tight"
                            value={roleFilter}
                            onChange={(e) => setRoleFilter(e.target.value)}
                        >
                            {["All", "Tutor", "Student", "Admin"].map(role => (
                                <option key={role} value={role}>{role}</option>
                            ))}
                        </select>
                        <LuChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                    </div>

                    <div className="relative group min-w-[100px]">
                        <select
                            className="w-full bg-[#f8f9fa] border-none rounded-2xl px-5 py-3 text-[13px] font-semibold text-gray-600 outline-none appearance-none cursor-pointer"
                            value={sortOrder}
                            onChange={(e) => setSortOrder(e.target.value)}
                        >
                            <option value="Desc">Desc</option>
                            <option value="Asc">Asc</option>
                        </select>
                        <LuChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto bg-white rounded-3xl border border-gray-100">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50/50 text-gray-400 text-xs font-bold uppercase tracking-widest border-b border-gray-100">
                            <th className="px-8 py-5">#</th>
                            <th className="px-6 py-5">Name</th>
                            <th className="px-6 py-5">Email/Phone</th>
                            <th className="px-6 py-5">Created date</th>
                            <th className="px-6 py-5">Role</th>
                            <th className="px-6 py-5 text-right pr-8">Email</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                        {filteredUsers.map((user) => (
                            <tr key={user.id} className="hover:bg-gray-50/50 transition-colors group">
                                <td className="px-8 py-6 text-sm text-gray-500 font-medium">{user.id}</td>
                                <td className="px-6 py-6">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center overflow-hidden">
                                            {/* Static icon for now back matching screenshot */}
                                            <div className="w-full h-full bg-[#2e524a]/80 flex items-center justify-center">
                                                <div className="w-6 h-6 bg-emerald-400 rounded-full opacity-50 blur-[2px]"></div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <span className="font-bold text-gray-800 text-[15px]">{user.name}</span>
                                            <LuExternalLink size={14} className="text-gray-300 group-hover:text-emerald-500 cursor-pointer" />
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-6">
                                    <div className="flex flex-col">
                                        <span className="text-sm font-medium text-gray-700">{user.email}</span>
                                        <span className="text-xs text-gray-400 mt-0.5">{user.phone}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-6 text-sm text-gray-500 font-medium">{user.date}</td>
                                <td className="px-6 py-6 font-semibold text-gray-600 text-sm">{user.role}</td>
                                <td className="px-6 py-6 text-right pr-8">
                                    <button className="p-2.5 bg-gray-50 rounded-xl text-gray-400 hover:text-emerald-500 hover:bg-emerald-50 transition-all inline-flex items-center justify-center">
                                        <LuMail size={18} />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Pagination Placeholder */}
            {filteredUsers.length === 0 && (
                <div className="py-20 text-center flex flex-col items-center">
                    <div className="bg-gray-50 p-6 rounded-full mb-4">
                        <LuSearch size={40} className="text-gray-200" />
                    </div>
                    <p className="text-gray-500 font-medium">No users found matching your filters.</p>
                </div>
            )}
        </div>
    );
}
