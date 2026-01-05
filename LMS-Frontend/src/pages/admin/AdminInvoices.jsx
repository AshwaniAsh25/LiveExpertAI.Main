import React, { useState } from "react";
import { LuSearch, LuChevronLeft, LuChevronRight, LuChevronDown } from "react-icons/lu";

export default function AdminInvoices() {
    const [searchTerm, setSearchTerm] = useState("");
    const [sortOrder, setSortOrder] = useState("Desc");
    const [filter, setFilter] = useState("All Invoices");

    // Dummy data
    const invoices = [
        { id: "23", orderId: "23", transactionId: "-", items: "1 Session", studentName: "Student 1229", paymentMethod: "Razorpay", avatar: "avatar" },
        { id: "22", orderId: "22", transactionId: "-", items: "1 Session", studentName: "Student 1229", paymentMethod: "Razorpay", avatar: "avatar" },
        { id: "21", orderId: "21", transactionId: "-", items: "1 Session", studentName: "Student 1229", paymentMethod: "Razorpay", avatar: "avatar" },
        { id: "20", orderId: "20", transactionId: "-", items: "1 Session", studentName: "Student Number 1", paymentMethod: "Razorpay", avatar: "sap-avatar" },
        { id: "19", orderId: "19", transactionId: "-", items: "1 Session", studentName: "Student Number 1", paymentMethod: "Razorpay", avatar: "sap-avatar" },
    ];

    return (
        <div className="animate-in fade-in duration-500">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
                <h2 className="text-[22px] font-bold text-gray-800">Invoices ({invoices.length})</h2>

                <div className="flex flex-wrap items-center gap-4">
                    {/* Filters */}
                    <div className="flex items-center gap-3">
                        <div className="relative min-w-[140px]">
                            <select
                                className="w-full bg-[#f8f9fa] border-none rounded-2xl px-5 py-3 text-[13px] font-semibold text-gray-600 outline-none appearance-none cursor-pointer"
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                            >
                                <option>All Invoices</option>
                                <option>Paid</option>
                                <option>Pending</option>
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
                                <th className="px-8 py-5 text-[14px] font-bold text-gray-600">#Order Id</th>
                                <th className="px-8 py-5 text-[14px] font-bold text-gray-600">Transaction Id</th>
                                <th className="px-8 py-5 text-[14px] font-bold text-gray-600">Items</th>
                                <th className="px-8 py-5 text-[14px] font-bold text-gray-600">Student Name</th>
                                <th className="px-8 py-5 text-[14px] font-bold text-gray-600">Payment Method</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {invoices.map((invoice) => (
                                <tr key={invoice.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-8 py-5 text-[14px] font-bold text-gray-700">{invoice.id}</td>
                                    <td className="px-8 py-5 text-[14px] font-medium text-gray-500">{invoice.transactionId}</td>
                                    <td className="px-8 py-5 text-[14px] font-bold text-gray-700">{invoice.items}</td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-100 flex-shrink-0">
                                                {invoice.avatar === 'sap-avatar' ? (
                                                    <div className="w-full h-full bg-[#0064d1] text-white text-[10px] font-bold flex items-center justify-center">SAP</div>
                                                ) : (
                                                    <img src="https://ui-avatars.com/api/?name=Student&background=random" alt="" className="w-full h-full object-cover" />
                                                )}
                                            </div>
                                            <span className="text-[14px] font-bold text-gray-700">{invoice.studentName}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5 text-[14px] font-medium text-gray-600">{invoice.paymentMethod}</td>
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
