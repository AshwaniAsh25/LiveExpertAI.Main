import React, { useState, useMemo } from "react";
import { LuSearch, LuChevronLeft, LuChevronRight, LuChevronDown } from "react-icons/lu";

export default function AdminLanguages() {
    // Dummy Data
    const [languages, setLanguages] = useState([
        { id: 1, name: "Afrikaans", description: "Afrikaans language" },
        { id: 2, name: "Albanian", description: "Albanian language" },
        { id: 3, name: "Amharic", description: "Amharic language" },
        { id: 4, name: "Arabic", description: "Arabic language" },
        { id: 5, name: "Aragonese", description: "Aragonese language" },
        { id: 6, name: "Armenian", description: "Armenian language" },
        { id: 7, name: "Asturian", description: "Asturian language" },
        { id: 8, name: "Azerbaijani", description: "Azerbaijani language" },
        { id: 9, name: "Basque", description: "Basque language" },
        { id: 10, name: "Belarusian", description: "Belarusian language" },
        { id: 11, name: "Bengali", description: "Bengali language" },
        { id: 12, name: "Bosnian", description: "Bosnian language" },
        { id: 13, name: "Breton", description: "Breton language" },
        { id: 14, name: "Bulgarian", description: "Bulgarian language" },
        { id: 15, name: "Burmese", description: "Burmese language" },
        { id: 16, name: "Catalan", description: "Catalan language" },
        { id: 17, name: "Chinese", description: "Chinese language" },
        { id: 18, name: "Corsican", description: "Corsican language" },
        { id: 19, name: "Croatian", description: "Croatian language" },
        { id: 20, name: "Czech", description: "Czech language" },
    ]);

    const [form, setForm] = useState({ name: "", description: "" });
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("Asc");
    const [limit, setLimit] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);
    const [selectedIds, setSelectedIds] = useState([]);

    // Filter & Sort
    const filteredLanguages = useMemo(() => {
        let result = [...languages];

        if (search) {
            const q = search.toLowerCase();
            result = result.filter(l => l.name.toLowerCase().includes(q));
        }

        if (sort === "Asc") {
            result.sort((a, b) => a.name.localeCompare(b.name));
        } else {
            result.sort((a, b) => b.name.localeCompare(a.name));
        }

        return result;
    }, [languages, search, sort]);

    // Pagination
    const paginatedLanguages = useMemo(() => {
        const start = (currentPage - 1) * limit;
        return filteredLanguages.slice(start, start + limit);
    }, [filteredLanguages, currentPage, limit]);

    const totalPages = Math.ceil(filteredLanguages.length / limit);

    // Handlers
    const handleAdd = (e) => {
        e.preventDefault(); // Handle native form submission
        if (!form.name) return;

        const newId = Math.max(...languages.map(l => l.id), 0) + 1;
        setLanguages([{ id: newId, ...form }, ...languages]);
        setForm({ name: "", description: "" });
    };

    const toggleSelection = (id) => {
        if (selectedIds.includes(id)) {
            setSelectedIds(selectedIds.filter(i => i !== id));
        } else {
            setSelectedIds([...selectedIds, id]);
        }
    };

    const toggleSelectAll = () => {
        const currentIds = paginatedLanguages.map(l => l.id);
        const allSelected = currentIds.every(id => selectedIds.includes(id));

        if (allSelected) {
            setSelectedIds(selectedIds.filter(id => !currentIds.includes(id)));
        } else {
            const newIds = [...selectedIds];
            currentIds.forEach(id => {
                if (!newIds.includes(id)) newIds.push(id);
            });
            setSelectedIds(newIds);
        }
    };

    const isAllSelected = paginatedLanguages.length > 0 && paginatedLanguages.every(l => selectedIds.includes(l.id));

    return (
        <div className="flex flex-col xl:flex-row gap-8 animate-in fade-in duration-500">
            {/* Left Column - Form */}
            <div className="w-full xl:w-[400px] shrink-0">
                <div className="bg-white rounded-[32px] p-8 border border-gray-100 sticky top-6">
                    <h2 className="text-[18px] font-bold text-gray-800 mb-8">Add new language</h2>
                    <form onSubmit={handleAdd} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[14px] font-semibold text-gray-700">Name</label>
                            <input
                                type="text"
                                placeholder="Name"
                                required
                                className="w-full bg-[#f8f9fa] rounded-xl px-5 py-3 text-[14px] outline-none border border-transparent focus:border-gray-200 transition-all font-medium text-gray-600 placeholder:text-gray-400"
                                value={form.name}
                                onChange={e => setForm({ ...form, name: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[14px] font-semibold text-gray-700">Description</label>
                            <textarea
                                placeholder="Description"
                                className="w-full bg-[#f8f9fa] rounded-xl px-5 py-3 text-[14px] outline-none border border-transparent focus:border-gray-200 transition-all font-medium text-gray-600 placeholder:text-gray-400 min-h-[120px] resize-none"
                                value={form.description}
                                onChange={e => setForm({ ...form, description: e.target.value })}
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full py-3 bg-[#1f4e3d] text-white rounded-xl font-bold text-[14px] hover:bg-[#183d30] transition-all shadow-lg shadow-[#1f4e3d]/20 active:scale-[0.98]"
                        >
                            Add now
                        </button>
                    </form>
                </div>
            </div>

            {/* Right Column - List */}
            <div className="flex-1 min-w-0">
                <div className="bg-white rounded-[32px] p-8 border border-gray-100 min-h-[600px] flex flex-col">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                        <h2 className="text-[18px] font-bold text-gray-800">Language</h2>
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
                                    placeholder="Search here"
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

                    {/* Table */}
                    <div className="flex-1 overflow-x-auto">
                        <div className="min-w-[600px]">
                            {/* Header */}
                            <div className="bg-[#f8f9fa] rounded-xl px-6 py-4 mb-4 flex items-center gap-6">
                                <div className="w-6 flex items-center justify-center">
                                    <input
                                        type="checkbox"
                                        className="w-5 h-5 rounded-md border-gray-300 text-[#1f4e3d] focus:ring-[#1f4e3d] cursor-pointer"
                                        checked={isAllSelected}
                                        onChange={toggleSelectAll}
                                    />
                                </div>
                                <div className="flex-1 text-[13px] font-bold text-gray-700">Name</div>
                                <div className="flex-1 text-[13px] font-bold text-gray-700 text-right">Description</div>
                            </div>

                            {/* Rows */}
                            <div className="space-y-2">
                                {paginatedLanguages.map((item) => (
                                    <div
                                        key={item.id}
                                        className={`bg-white border hover:border-gray-100 px-6 py-5 rounded-xl transition-all hover:shadow-sm group flex items-center gap-6 ${selectedIds.includes(item.id) ? "border-[#1f4e3d] bg-gray-50/30" : "border-gray-50"}`}
                                    >
                                        <div className="w-6 flex items-center justify-center">
                                            <input
                                                type="checkbox"
                                                className="w-5 h-5 rounded-md border-gray-300 text-[#1f4e3d] focus:ring-[#1f4e3d] cursor-pointer"
                                                checked={selectedIds.includes(item.id)}
                                                onChange={() => toggleSelection(item.id)}
                                            />
                                        </div>
                                        <div className="flex-1 text-[14px] text-gray-700 font-medium group-hover:text-[#1f4e3d] transition-colors">
                                            {item.name}
                                        </div>
                                        <div className="flex-1 text-[14px] text-gray-500 text-right">
                                            {item.description}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {paginatedLanguages.length === 0 && (
                                <div className="py-12 text-center text-gray-400 text-sm flex flex-col items-center gap-2">
                                    <LuSearch size={24} className="opacity-20" />
                                    <p>No languages found matching "{search}"</p>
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
