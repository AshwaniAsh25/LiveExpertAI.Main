import React, { useState } from "react";
import { LuSearch, LuChevronLeft, LuChevronRight, LuChevronDown } from "react-icons/lu";

export default function AdminDisputes() {
    const [searchTerm, setSearchTerm] = useState("");
    const [sortOrder, setSortOrder] = useState("Desc");
    const [filter, setFilter] = useState("All");

    // Dummy data
    const disputes = [
        {
            id: "1",
            title: "Tutor No-Show",
            disputeId: "DIS-1dGfyY",
            session: "08:03 AM - 08:03 AM",
            student: "Student Name",
            tutor: "Tutor Name",
            dateCreated: "17 Nov 2025",
            status: "Closed"
        }
    ];

    return (
        <div className="animate-in fade-in duration-500">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
                <h2 className="text-[22px] font-bold text-gray-800">All Disputes ({disputes.length})</h2>

                <div className="flex flex-wrap items-center gap-4">
                    {/* Filters */}
                    <div className="flex items-center gap-3">
                        <div className="relative min-w-[120px]">
                            <select
                                className="w-full bg-[#f8f9fa] border-none rounded-2xl px-5 py-3 text-[13px] font-semibold text-gray-600 outline-none appearance-none cursor-pointer"
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                            >
                                <option>All</option>
                                <option>Pending</option>
                                <option>Resolved</option>
                            </select>
                            <LuChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                        </div>
                        <div className="relative min-w-[100px]">
                            <select
                                className="w-full bg-[#f8f9fa] border-none rounded-2xl px-5 py-3 text-[13px] font-semibold text-gray-600 outline-none appearance-none cursor-pointer"
                                value={sortOrder}
                                onChange={(e) => setSortOrder(e.target.value)}
                            >
                                <option>Desc</option>
                                <option>Asc</option>
                            </select>
                            <LuChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                        </div>
                    </div>

                    {/* Search */}
                    <div className="relative flex-1 min-w-[200px] lg:max-w-[300px]">
                        <LuSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search"
                            className="w-full bg-[#f8f9fa] rounded-2xl pl-12 pr-6 py-3 text-[13px] outline-none focus:bg-gray-100 transition-all font-medium"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-[24px] border border-gray-100/60 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-[#f8f9fa]">
                                <th className="px-8 py-5 text-[14px] font-bold text-gray-600">Dispute</th>
                                <th className="px-8 py-5 text-[14px] font-bold text-gray-600">Session</th>
                                <th className="px-8 py-5 text-[14px] font-bold text-gray-600 text-center">Student</th>
                                <th className="px-8 py-5 text-[14px] font-bold text-gray-600 text-center">Tutor</th>
                                <th className="px-8 py-5 text-[14px] font-bold text-gray-600">Date Created</th>
                                <th className="px-8 py-5 text-[14px] font-bold text-gray-600">Status</th>
                                <th className="px-8 py-5 text-[14px] font-bold text-gray-600">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {disputes.map((dispute) => (
                                <tr key={dispute.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-8 py-5">
                                        <div className="flex flex-col">
                                            <span className="text-[14px] font-bold text-gray-800">{dispute.title}</span>
                                            <span className="text-[12px] text-gray-400">{dispute.disputeId}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center overflow-hidden">
                                                <div className="w-full h-full bg-[#10b981] opacity-80"></div>
                                            </div>
                                            <span className="text-[14px] font-medium text-gray-600">{dispute.session}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex justify-center">
                                            <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center">
                                                <img src={`https://ui-avatars.com/api/?name=${dispute.student}&background=random`} alt="" className="w-full h-full object-cover" />
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex justify-center">
                                            <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center">
                                                <img src={`https://ui-avatars.com/api/?name=${dispute.tutor}&background=random`} alt="" className="w-full h-full object-cover" />
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5 text-[14px] font-medium text-gray-600">{dispute.dateCreated}</td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-2 bg-gray-100 rounded-full px-3 py-1 w-fit">
                                            <div className="w-2 h-2 rounded-full bg-gray-600"></div>
                                            <span className="text-[12px] font-bold text-gray-600">{dispute.status}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <button className="text-[13px] font-bold text-gray-700 hover:bg-gray-100 px-4 py-2 rounded-lg transition-all border border-gray-100">
                                            View Detail
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Placeholder */}
                <div className="px-8 py-4 border-t border-gray-50 flex items-center justify-end gap-2 bg-[#f8f9fa]">
                    <button className="p-2 text-gray-400 hover:text-gray-600"><LuChevronLeft size={20} /></button>
                    <button className="p-2 text-gray-400 hover:text-gray-600"><LuChevronRight size={20} /></button>
                </div>
            </div>
        </div>
    );
}
