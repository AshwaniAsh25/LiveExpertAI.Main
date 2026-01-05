import React, { useState } from "react";
import { LuSearch, LuChevronLeft, LuChevronRight, LuChevronDown } from "react-icons/lu";

export default function AdminIdentityVerification() {
    const [searchTerm, setSearchTerm] = useState("");
    const [sortOrder, setSortOrder] = useState("Desc");
    const [statusFilter, setStatusFilter] = useState("Non verified users");

    // Dummy data from screenshots
    const requests = [
        {
            id: "26",
            name: "Gogula Devendhar",
            country: "India",
            guardianInfo: "-",
            schoolInfo: "-",
            status: "ACCEPTED",
            avatar: "https://ui-avatars.com/api/?name=Gogula+Devendhar&background=random",
            documentThumb: "https://via.placeholder.com/40x25?text=ID"
        },
        {
            id: "25",
            name: "Madhu Sudan Reddy",
            country: "India",
            guardianInfo: "-",
            schoolInfo: "-",
            status: "ACCEPTED",
            avatar: "https://ui-avatars.com/api/?name=Madhu+Sudan+Reddy&background=random",
            documentThumb: "https://via.placeholder.com/40x25?text=ID"
        },
        {
            id: "24",
            name: "shyam prasad",
            country: "India",
            guardianInfo: "-",
            schoolInfo: "-",
            status: "ACCEPTED",
            avatar: "https://ui-avatars.com/api/?name=shyam+prasad&background=random",
            documentThumb: "https://via.placeholder.com/40x25?text=ID"
        },
        {
            id: "21",
            name: "RAM",
            country: "India",
            guardianInfo: "-",
            schoolInfo: "-",
            status: "ACCEPTED",
            avatar: "https://ui-avatars.com/api/?name=RAM&background=random",
            documentThumb: "https://via.placeholder.com/40x25?text=ID"
        }
    ];

    return (
        <div className="animate-in fade-in duration-500">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
                <h2 className="text-[22px] font-bold text-gray-800">All Identity Verification Request (13)</h2>

                <div className="flex flex-wrap items-center gap-4">
                    <div className="flex items-center gap-3">
                        <div className="relative min-w-[170px]">
                            <select
                                className="w-full bg-[#f8f9fa] border-none rounded-2xl px-5 py-3 text-[13px] font-semibold text-gray-600 outline-none appearance-none cursor-pointer"
                                value={statusFilter}
                                onChange={(e) => setStatusFilter(e.target.value)}
                            >
                                <option>Non verified users</option>
                                <option>Verified users</option>
                                <option>Rejected users</option>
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

            <div className="bg-white rounded-[24px] border border-gray-100/60 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-[#f8f9fa]">
                                <th className="px-8 py-5 text-[13px] font-bold text-gray-500 text-center w-20">#</th>
                                <th className="px-6 py-5 text-[13px] font-bold text-gray-500">Name</th>
                                <th className="px-6 py-5 text-[13px] font-bold text-gray-500">Country</th>
                                <th className="px-6 py-5 text-[13px] font-bold text-gray-500 text-center">Gaurdian Info</th>
                                <th className="px-6 py-5 text-[13px] font-bold text-gray-500 text-center">School Info</th>
                                <th className="px-6 py-5 text-[13px] font-bold text-gray-500 text-center">Identity Document</th>
                                <th className="px-6 py-5 text-[13px] font-bold text-gray-500 text-center">Status</th>
                                <th className="px-8 py-5 text-[13px] font-bold text-gray-500 text-right">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {requests.map((req) => (
                                <tr key={req.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-8 py-5 text-[14px] font-bold text-gray-700 text-center">{req.id}</td>
                                    <td className="px-6 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 shadow-sm border border-gray-100">
                                                <img src={req.avatar} alt="" className="w-full h-full object-cover" />
                                            </div>
                                            <span className="text-[14px] font-bold text-gray-800">{req.name}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5 text-[14px] font-medium text-gray-600">{req.country}</td>
                                    <td className="px-6 py-5 text-[14px] font-medium text-gray-400 text-center">{req.guardianInfo}</td>
                                    <td className="px-6 py-5 text-[14px] font-medium text-gray-400 text-center">{req.schoolInfo}</td>
                                    <td className="px-6 py-5 text-center">
                                        <div className="flex justify-center">
                                            <div className="w-12 h-8 rounded-lg overflow-hidden border border-gray-100 shadow-sm bg-gray-50 flex items-center justify-center">
                                                <img src={req.documentThumb} alt="ID" className="max-w-full h-auto opacity-80" />
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-5">
                                        <div className="flex justify-center">
                                            <div className="flex items-center gap-2 bg-emerald-50 text-emerald-600 px-3 py-1.5 rounded-lg border border-emerald-100/50">
                                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></div>
                                                <span className="text-[11px] font-extrabold uppercase tracking-wide">{req.status}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5 text-right">
                                        <button className="p-2 text-gray-400 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-all">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                                <circle cx="12" cy="12" r="1" fill="currentColor" />
                                                <circle cx="12" cy="5" r="1" fill="currentColor" />
                                                <circle cx="12" cy="19" r="1" fill="currentColor" />
                                            </svg>
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <div className="px-8 py-4 border-t border-gray-50 flex items-center justify-end gap-2 bg-[#f8f9fa]">
                    <button className="p-2 text-gray-400 hover:text-gray-600"><LuChevronLeft size={20} /></button>
                    <button className="p-2 text-gray-400 hover:text-gray-600"><LuChevronRight size={20} /></button>
                </div>
            </div>
        </div>
    );
}
