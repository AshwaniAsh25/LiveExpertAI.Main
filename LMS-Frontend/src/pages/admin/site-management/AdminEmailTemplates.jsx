import React, { useState, useMemo } from "react";
import { LuSearch, LuChevronLeft, LuChevronRight, LuChevronDown } from "react-icons/lu";

export default function AdminEmailTemplates() {
    // Dummy Data source
    const [templates, setTemplates] = useState([
        { id: 1, title: "Dispute Resolution Notification", type: "Dispute" },
        { id: 2, title: "Dispute Reason", type: "Dispute" },
        { id: 3, title: "Session Request", type: "Session" },
        { id: 4, title: "Booking Completion Request", type: "Booking" },
        { id: 5, title: "Meeting Link for Your Upcoming Session", type: "Session" },
        { id: 6, title: "New Message Notification", type: "Message" },
        { id: 7, title: "Withdraw Wallet Amount Request", type: "Wallet" },
        { id: 8, title: "Booking Rescheduled", type: "Booking" },
        { id: 9, title: "Session Booking", type: "Booking" },
        { id: 10, title: "Welcome Email", type: "Account" },
        { id: 11, title: "Password Reset Request", type: "Account" },
        { id: 12, title: "Account Verification", type: "Account" },
        { id: 13, title: "Tutor Approval Notification", type: "Tutor" },
        { id: 14, title: "Tutor Rejection Notification", type: "Tutor" },
        { id: 15, title: "Student Feedback Request", type: "Session" },
        { id: 16, title: "Payment Successful", type: "Payment" },
        { id: 17, title: "Payment Failed", type: "Payment" },
        { id: 18, title: "Subscription Expiring Soon", type: "Subscription" },
        { id: 19, title: "Subscription Renewed", type: "Subscription" },
        { id: 20, title: "New Course Available", type: "Marketing" },
        { id: 21, title: "Weekly Newsletter", type: "Marketing" },
        { id: 22, title: "Profile Update Confirmation", type: "Account" },
        { id: 23, title: "Booking Cancelled", type: "Booking" },
        { id: 24, title: "Refund Processed", type: "Payment" },
        { id: 25, title: "Gift Card Received", type: "Wallet" },
        { id: 26, title: "Referral Bonus Credited", type: "Wallet" },
        { id: 27, title: "System Maintenance Alert", type: "System" },
        { id: 28, title: "Policy Update Notice", type: "System" },
        { id: 29, title: "Inactive Account Warning", type: "Account" },
        { id: 30, title: "Account Deleted", type: "Account" },
        { id: 31, title: "New Login From New Device", type: "Security" },
        { id: 32, title: "Session Reminder (1 Hour)", type: "Session" },
        { id: 33, title: "Session Reminder (24 Hours)", type: "Session" },
    ]);

    const [availableTemplates] = useState([
        "Generic Notification",
        "Marketing Blast",
        "Custom Alert",
        "Holiday Greeting"
    ]);

    const [selectedNewTemplate, setSelectedNewTemplate] = useState("");
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("Asc");
    const [limit, setLimit] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);

    // Filtering & Sorting
    const filteredTemplates = useMemo(() => {
        let result = [...templates];

        // Search
        if (search) {
            const q = search.toLowerCase();
            result = result.filter(t => t.title.toLowerCase().includes(q));
        }

        // Sort
        if (sort === "Asc") {
            result.sort((a, b) => a.title.localeCompare(b.title));
        } else {
            result.sort((a, b) => b.title.localeCompare(a.title));
        }

        return result;
    }, [templates, search, sort]);

    // Pagination
    const paginatedTemplates = useMemo(() => {
        const start = (currentPage - 1) * limit;
        return filteredTemplates.slice(start, start + limit);
    }, [filteredTemplates, currentPage, limit]);

    const totalPages = Math.ceil(filteredTemplates.length / limit);

    const handleAddTemplate = () => {
        if (!selectedNewTemplate) return;
        const newId = Math.max(...templates.map(t => t.id), 0) + 1;
        setTemplates([{ id: newId, title: selectedNewTemplate, type: "Custom" }, ...templates]);
        setSelectedNewTemplate("");
    };

    return (
        <div className="flex flex-col xl:flex-row gap-8 animate-in fade-in duration-500">
            {/* Left Column - Add New */}
            <div className="w-full xl:w-[400px] shrink-0">
                <div className="bg-white rounded-[32px] p-8 border border-gray-100 sticky top-6">
                    <h2 className="text-[18px] font-bold text-gray-800 mb-8">Add new template</h2>
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[14px] font-semibold text-gray-700">Select template:</label>
                            <div className="relative">
                                <select
                                    className="w-full appearance-none bg-[#f8f9fa] rounded-xl px-5 py-3 text-[14px] outline-none border border-transparent focus:border-gray-200 transition-all font-medium text-gray-600 cursor-pointer"
                                    value={selectedNewTemplate}
                                    onChange={e => setSelectedNewTemplate(e.target.value)}
                                >
                                    <option value="" disabled>Select template</option>
                                    {availableTemplates.map(opt => (
                                        <option key={opt} value={opt}>{opt}</option>
                                    ))}
                                </select>
                                <LuChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
                            </div>
                        </div>
                        <button
                            onClick={handleAddTemplate}
                            disabled={!selectedNewTemplate}
                            className="w-full py-3 bg-[#1f4e3d] text-white rounded-xl font-bold text-[14px] hover:bg-[#183d30] transition-all shadow-lg shadow-[#1f4e3d]/20 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Add new template
                        </button>
                    </div>
                </div>
            </div>

            {/* Right Column - List */}
            <div className="flex-1 min-w-0">
                <div className="bg-white rounded-[32px] p-8 border border-gray-100 min-h-[600px] flex flex-col">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                        <h2 className="text-[18px] font-bold text-gray-800">All Email Templates</h2>
                        <div className="flex items-center gap-3">
                            {/* Sort */}
                            <div className="relative group">
                                <select
                                    className="appearance-none bg-[#f8f9fa] pl-4 pr-10 py-2.5 rounded-xl text-[13px] font-medium text-gray-600 outline-none border border-transparent hover:border-gray-200 transition-all cursor-pointer min-w-[100px]"
                                    value={sort}
                                    onChange={e => setSort(e.target.value)}
                                >
                                    <option value="Asc">Asc</option>
                                    <option value="Desc">Desc</option>
                                </select>
                                <LuChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={14} />
                            </div>

                            {/* Limit */}
                            <div className="relative group">
                                <select
                                    className="appearance-none bg-[#f8f9fa] pl-4 pr-8 py-2.5 rounded-xl text-[13px] font-medium text-gray-600 outline-none border border-transparent hover:border-gray-200 transition-all cursor-pointer"
                                    value={limit}
                                    onChange={e => {
                                        setLimit(Number(e.target.value));
                                        setCurrentPage(1);
                                    }}
                                >
                                    <option value="10">10</option>
                                    <option value="20">20</option>
                                    <option value="50">50</option>
                                </select>
                                <LuChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={14} />
                            </div>

                            {/* Search */}
                            <div className="relative">
                                <input
                                    type="text"
                                    placeholder="Search"
                                    className="bg-[#f8f9fa] pl-10 pr-4 py-2.5 rounded-xl text-[13px] font-medium text-gray-600 outline-none border border-transparent focus:border-gray-200 transition-all w-[180px] focus:w-[240px] placeholder:text-gray-400"
                                    value={search}
                                    onChange={e => {
                                        setSearch(e.target.value);
                                        setCurrentPage(1);
                                    }}
                                />
                                <LuSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                            </div>
                        </div>
                    </div>

                    {/* Table / List */}
                    <div className="flex-1 overflow-x-auto">
                        <div className="min-w-[500px]">
                            {/* Header */}
                            <div className="bg-[#f8f9fa] rounded-xl px-6 py-4 mb-4 grid grid-cols-1">
                                <span className="text-[13px] font-bold text-gray-700">Email title</span>
                            </div>

                            {/* Rows */}
                            <div className="space-y-2">
                                {paginatedTemplates.map((template) => (
                                    <div
                                        key={template.id}
                                        className="bg-white border border-gray-50 hover:border-gray-100 px-6 py-5 rounded-xl transition-all hover:shadow-sm group cursor-pointer"
                                    >
                                        <div className="flex justify-between items-center">
                                            <span className="text-[14px] text-gray-600 font-medium group-hover:text-[#1f4e3d] transition-colors">{template.title}</span>
                                            {/* Could add Actions here if needed (Edit/Delete) - Placeholder for now */}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {paginatedTemplates.length === 0 && (
                                <div className="py-12 text-center text-gray-400 text-sm flex flex-col items-center gap-2">
                                    <LuSearch size={24} className="opacity-20" />
                                    <p>No templates found matching "{search}"</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Pagination */}
                    {totalPages > 0 && (
                        <div className="pt-8 mt-auto flex justify-end gap-2">
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                disabled={currentPage === 1}
                                className="w-9 h-9 rounded-xl flex items-center justify-center bg-white border border-gray-100 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                <LuChevronLeft size={16} />
                            </button>

                            {Array.from({ length: totalPages }).map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentPage(i + 1)}
                                    className={`w-9 h-9 rounded-xl flex items-center justify-center text-[13px] font-bold transition-all ${currentPage === i + 1
                                            ? "bg-[#1f4e3d] text-white shadow-lg shadow-[#1f4e3d]/20 scale-105"
                                            : "bg-white border border-gray-100 text-gray-600 hover:bg-gray-50"
                                        }`}
                                >
                                    {i + 1}
                                </button>
                            ))}

                            <button
                                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                disabled={currentPage === totalPages}
                                className="w-9 h-9 rounded-xl flex items-center justify-center bg-white border border-gray-100 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                <LuChevronRight size={16} />
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
