import React, { useState } from "react";
import { LuSearch, LuChevronLeft, LuChevronRight, LuChevronDown, LuInfo } from "react-icons/lu";

export default function AdminBookings() {
    const [searchTerm, setSearchTerm] = useState("");
    const [sortOrder, setSortOrder] = useState("Desc");
    const [filter, setFilter] = useState("All Bookings");

    // Dummy data
    const bookings = [
        { id: "23", orderId: "23", transactionId: "-", subject: "SAP Basis", degree: "Graduate (Masters Degree)", studentName: "Student 1229", avatar: "avatar" },
        { id: "22", orderId: "22", transactionId: "-", subject: "SAP HANA", degree: "Graduate (Masters Degree)", studentName: "Student 1229", avatar: "avatar" },
        { id: "21", orderId: "21", transactionId: "-", subject: "SAP BTP", degree: "Graduate (Masters Degree)", studentName: "Student 1229", avatar: "avatar" },
        { id: "20", orderId: "20", transactionId: "-", subject: "SAP BTP", degree: "Graduate (Masters Degree)", studentName: "Student Number 1", avatar: "sap-avatar" },
    ];

    return (
        <div className="animate-in fade-in duration-500">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
                <h2 className="text-[22px] font-bold text-gray-800">All Bookings ({bookings.length})</h2>

                <div className="flex flex-wrap items-center gap-4">
                    {/* Filters */}
                    <div className="flex flex-wrap items-center gap-3">
                        <div className="relative min-w-[140px]">
                            <select className="w-full bg-[#f8f9fa] border-none rounded-2xl px-5 py-3 text-[13px] font-semibold text-gray-600 outline-none appearance-none cursor-pointer">
                                <option>All Bookings</option>
                            </select>
                            <LuChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                        </div>
                        <div className="relative min-w-[160px]">
                            <select className="w-full bg-[#f8f9fa] border-none rounded-2xl px-5 py-3 text-[13px] font-semibold text-gray-600 outline-none appearance-none cursor-pointer">
                                <option>Select Subject</option>
                            </select>
                            <LuChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                        </div>
                        <div className="relative min-w-[160px]">
                            <select className="w-full bg-[#f8f9fa] border-none rounded-2xl px-5 py-3 text-[13px] font-semibold text-gray-600 outline-none appearance-none cursor-pointer">
                                <option>Select Sub group</option>
                            </select>
                            <LuChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                        </div>
                        <div className="relative min-w-[100px]">
                            <select className="w-full bg-[#f8f9fa] border-none rounded-2xl px-5 py-3 text-[13px] font-semibold text-gray-600 outline-none appearance-none cursor-pointer">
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
                                <th className="px-8 py-5 text-[14px] font-bold text-gray-600">#Order Id</th>
                                <th className="px-8 py-5 text-[14px] font-bold text-gray-600">Transaction Id</th>
                                <th className="px-8 py-5 text-[14px] font-bold text-gray-600">Subject</th>
                                <th className="px-8 py-5 text-[14px] font-bold text-gray-600">Student Name</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {bookings.map((booking) => (
                                <tr key={booking.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-8 py-5 text-[14px] font-bold text-gray-700">{booking.id}</td>
                                    <td className="px-8 py-5 text-[14px] font-medium text-gray-500">{booking.transactionId}</td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg bg-[#10b981] opacity-80 shrink-0"></div>
                                            <div className="flex flex-col">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[14px] font-bold text-gray-700">{booking.subject}</span>
                                                    <LuInfo className="text-gray-400" size={14} />
                                                </div>
                                                <span className="text-[12px] text-gray-400">{booking.degree}</span>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full overflow-hidden shrink-0">
                                                {booking.avatar === 'sap-avatar' ? (
                                                    <div className="w-full h-full bg-[#0064d1] text-white text-[10px] font-bold flex items-center justify-center">SAP</div>
                                                ) : (
                                                    <img src="https://ui-avatars.com/api/?name=Student&background=random" alt="" className="w-full h-full object-cover" />
                                                )}
                                            </div>
                                            <span className="text-[14px] font-bold text-gray-700">{booking.studentName}</span>
                                        </div>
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
