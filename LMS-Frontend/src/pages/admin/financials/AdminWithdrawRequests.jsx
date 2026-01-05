import React, { useState } from "react";
import { LuSearch, LuChevronDown } from "react-icons/lu";

export default function AdminWithdrawRequests() {
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [sortOrder, setSortOrder] = useState("Asc");
    const [perPage, setPerPage] = useState("10");

    const requests = [
        { id: "101", tutor: "Rahul Sharma", amount: "₹ 5,000", date: "22 Dec 2025", status: "Pending", method: "UPI" },
        { id: "102", tutor: "Priya Singh", amount: "₹ 12,800", date: "21 Dec 2025", status: "Accepted", method: "Bank Transfer" },
        { id: "103", tutor: "Amit Patel", amount: "₹ 3,200", date: "20 Dec 2025", status: "Rejected", method: "PayPal" },
    ];

    const filteredRequests = requests.filter(req =>
        (statusFilter === "All" || req.status === statusFilter) &&
        (req.tutor.toLowerCase().includes(searchTerm.toLowerCase()))
    );

    return (
        <div className="animate-in fade-in duration-500">
            <div className="bg-white rounded-[24px] border border-gray-100/60 overflow-hidden min-h-[600px] flex flex-col p-8 shadow-sm">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
                    <h2 className="text-[22px] font-bold text-gray-800">Withdraw requests ({filteredRequests.length})</h2>

                    <div className="flex flex-wrap items-center gap-4">
                        <div className="flex items-center gap-3">
                            <div className="relative min-w-[120px]">
                                <select
                                    className="w-full bg-[#f8f9fa] border-none rounded-2xl px-5 py-3 text-[13px] font-semibold text-gray-600 outline-none appearance-none cursor-pointer"
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                >
                                    <option>All</option>
                                    <option>Pending</option>
                                    <option>Accepted</option>
                                    <option>Rejected</option>
                                </select>
                                <LuChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                            </div>
                            <div className="relative min-w-[100px]">
                                <select
                                    className="w-full bg-[#f8f9fa] border-none rounded-2xl px-5 py-3 text-[13px] font-semibold text-gray-600 outline-none appearance-none cursor-pointer"
                                    value={sortOrder}
                                    onChange={(e) => setSortOrder(e.target.value)}
                                >
                                    <option>Asc</option>
                                    <option>Desc</option>
                                </select>
                                <LuChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                            </div>
                        </div>

                        <div className="relative flex-1 min-w-[200px] lg:max-w-[300px]">
                            <LuSearch className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search tutor..."
                                className="w-full bg-[#f8f9fa] rounded-2xl pl-12 pr-6 py-3 text-[13px] outline-none focus:bg-gray-100 transition-all font-medium"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                {filteredRequests.length > 0 ? (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-[#f8f9fa]">
                                    <th className="px-6 py-4 text-[13px] font-bold text-gray-500 uppercase">#ID</th>
                                    <th className="px-6 py-4 text-[13px] font-bold text-gray-500 uppercase">Tutor</th>
                                    <th className="px-6 py-4 text-[13px] font-bold text-gray-500 uppercase">Amount</th>
                                    <th className="px-6 py-4 text-[13px] font-bold text-gray-500 uppercase">Method</th>
                                    <th className="px-6 py-4 text-[13px] font-bold text-gray-500 uppercase text-center">Date</th>
                                    <th className="px-6 py-4 text-[13px] font-bold text-gray-500 uppercase text-center">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {filteredRequests.map((req) => (
                                    <tr key={req.id} className="hover:bg-gray-50/50 transition-colors">
                                        <td className="px-6 py-5 text-[14px] font-bold text-gray-700">#{req.id}</td>
                                        <td className="px-6 py-5">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center text-[10px] font-bold text-emerald-700 uppercase">
                                                    {req.tutor.charAt(0)}
                                                </div>
                                                <span className="text-[14px] font-bold text-gray-800">{req.tutor}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-5 text-[14px] font-extrabold text-[#1f4e3d]">{req.amount}</td>
                                        <td className="px-6 py-5 text-[13px] font-medium text-gray-600">{req.method}</td>
                                        <td className="px-6 py-5 text-[13px] font-medium text-gray-500 text-center">{req.date}</td>
                                        <td className="px-6 py-5">
                                            <div className="flex justify-center">
                                                <span className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase ${req.status === 'Accepted' ? 'bg-emerald-50 text-emerald-600' :
                                                    req.status === 'Pending' ? 'bg-amber-50 text-amber-600' :
                                                        'bg-red-50 text-red-600'
                                                    }`}>
                                                    {req.status}
                                                </span>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center space-y-4">
                        <div className="w-48 h-48 relative opacity-80">
                            <svg viewBox="0 0 200 200" className="w-full h-full">
                                <circle cx="100" cy="100" r="80" fill="#f8f9fa" />
                                <rect x="70" y="60" width="60" height="80" rx="4" fill="#d1e7dd" opacity="0.4" />
                                <line x1="80" y1="80" x2="120" y2="80" stroke="#1f4e3d" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
                                <line x1="80" y1="95" x2="110" y2="95" stroke="#1f4e3d" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
                                <circle cx="100" cy="115" r="15" stroke="#1f4e3d" strokeWidth="2" fill="none" opacity="0.5" />
                                <path d="M95 115Q100 120 105 115" stroke="#1f4e3d" strokeWidth="2" fill="none" opacity="0.5" />
                                <circle cx="93" cy="110" r="1" fill="#1f4e3d" opacity="0.5" />
                                <circle cx="107" cy="110" r="1" fill="#1f4e3d" opacity="0.5" />
                                <line x1="110" y1="125" x2="130" y2="145" stroke="#1f4e3d" strokeWidth="2" opacity="0.5" />
                                <circle cx="50" cy="50" r="5" stroke="#cbd5e0" fill="none" strokeWidth="2" />
                            </svg>
                        </div>
                        <h3 className="text-[20px] font-extrabold text-gray-800">No record added yet!</h3>
                    </div>
                )}
            </div>
        </div>
    );
}
