import React, { useState } from "react";
import { LuSearch, LuChevronLeft, LuChevronRight, LuChevronDown, LuTrash2, LuStar } from "react-icons/lu";

export default function AdminReviews() {
    const [searchTerm, setSearchTerm] = useState("");
    const [sortOrder, setSortOrder] = useState("Desc");

    // Dummy data
    const reviews = [
        {
            id: "54",
            reviewer: "Student Number 1",
            reviewDate: "December 04, 2025",
            rating: "5.0/5.0",
            text: "Simple Session Easy to understand the logics",
            tutor: "Shyam Prasad",
            reviewedOn: "SAP BTP",
            tutorAvatar: "https://ui-avatars.com/api/?name=Shyam+Prasad&background=random",
            reviewerAvatar: "https://ui-avatars.com/api/?name=Student+Number+1&background=0064d1&color=fff"
        },
        {
            id: "53",
            reviewer: "Kiran Yadav",
            reviewDate: "December 01, 2025",
            rating: "5.0/5.0",
            text: "The session was great. Shyam sir has clarified all my doubts.",
            tutor: "SHYAM MAHADEV",
            reviewedOn: "SAP Basis",
            tutorAvatar: "https://ui-avatars.com/api/?name=Shyam+Mahadev&background=random",
            reviewerAvatar: "https://ui-avatars.com/api/?name=Kiran+Yadav&background=random"
        }
    ];

    return (
        <div className="animate-in fade-in duration-500">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-8">
                <h2 className="text-[22px] font-bold text-gray-800">All reviews ({reviews.length})</h2>

                <div className="flex flex-wrap items-center gap-4">
                    {/* Filters */}
                    <div className="flex items-center gap-3">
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
                                <th className="px-8 py-5 text-[14px] font-bold text-gray-600">#</th>
                                <th className="px-8 py-5 text-[14px] font-bold text-gray-600 text-center">Reviewer</th>
                                <th className="px-8 py-5 text-[14px] font-bold text-gray-600">Review date</th>
                                <th className="px-8 py-5 text-[14px] font-bold text-gray-600">Review/Text</th>
                                <th className="px-8 py-5 text-[14px] font-bold text-gray-600">Tutor</th>
                                <th className="px-8 py-5 text-[14px] font-bold text-gray-600">Reviewed on</th>
                                <th className="px-8 py-5 text-[14px] font-bold text-gray-600">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {reviews.map((review) => (
                                <tr key={review.id} className="hover:bg-gray-50/50 transition-colors">
                                    <td className="px-8 py-5 text-[14px] font-bold text-gray-700">{review.id}</td>
                                    <td className="px-8 py-5">
                                        <div className="flex flex-col items-center gap-2">
                                            <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0">
                                                <img src={review.reviewerAvatar} alt="" className="w-full h-full object-cover" />
                                            </div>
                                            <span className="text-[12px] font-bold text-gray-700 text-center whitespace-nowrap">{review.reviewer}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5 text-[13px] font-medium text-gray-500 whitespace-nowrap">
                                        {review.reviewDate}
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex flex-col gap-1.5 min-w-[200px]">
                                            <div className="flex items-center gap-1 text-amber-400">
                                                <LuStar fill="currentColor" size={14} />
                                                <span className="text-[14px] font-bold text-gray-700">{review.rating}</span>
                                            </div>
                                            <p className="text-[13px] text-gray-500 leading-relaxed font-medium">{review.text}</p>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0">
                                                <img src={review.tutorAvatar} alt="" className="w-full h-full object-cover" />
                                            </div>
                                            <span className="text-[13px] font-bold text-gray-700">{review.tutor}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-lg bg-[#10b981] opacity-80 shrink-0"></div>
                                            <span className="text-[13px] font-bold text-gray-700">{review.reviewedOn}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-5">
                                        <button className="p-2.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all">
                                            <LuTrash2 size={20} />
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
