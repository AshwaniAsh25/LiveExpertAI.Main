import React, { useState, useMemo } from "react";
import { LuSearch, LuChevronLeft, LuChevronRight, LuChevronDown } from "react-icons/lu";

export default function AdminManagePages() {
    // Initial dummy data matching the screenshot style
    const [pages, setPages] = useState([
        { id: 1, name: "Home Page", slug: "", title: "Home Page", description: "Main landing page", url: "https://www.liveexpert.ai" },
        { id: 2, name: "Home Page 2", slug: "home-two", title: "Home Page 2", description: "Alternative home", url: "https://www.liveexpert.ai/home-two" },
        { id: 3, name: "Home Page 3", slug: "home-three", title: "Home Page 3", description: "Alternative home", url: "https://www.liveexpert.ai/home-three" },
        { id: 4, name: "Home Page 4", slug: "home-four", title: "Home Page 4", description: "Alternative home", url: "https://www.liveexpert.ai/home-four" },
        { id: 5, name: "Home Page 5", slug: "home-five", title: "Home Page 5", description: "Alternative home", url: "https://www.liveexpert.ai/home-five" },
        { id: 6, name: "Home Page 6", slug: "home-six", title: "Home Page 6", description: "Alternative home", url: "https://www.liveexpert.ai/home-six" },
        { id: 7, name: "Home Page 7", slug: "home-seven", title: "Home Page 7", description: "Alternative home", url: "https://www.liveexpert.ai/home-seven" },
        { id: 8, name: "Home Page 8", slug: "home-eight", title: "Home Page 8", description: "Alternative home", url: "https://www.liveexpert.ai/home-eight" },
    ]);

    const [form, setForm] = useState({ name: "", title: "", description: "", slug: "" });
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("Asc");
    const [limit, setLimit] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);

    const filteredPages = useMemo(() => {
        let result = [...pages];

        // Search
        if (search) {
            const q = search.toLowerCase();
            result = result.filter(p =>
                p.name.toLowerCase().includes(q) ||
                p.url.toLowerCase().includes(q)
            );
        }

        // Sort
        if (sort === "Asc") {
            result.sort((a, b) => a.name.localeCompare(b.name));
        } else {
            result.sort((a, b) => b.name.localeCompare(a.name));
        }

        return result;
    }, [pages, search, sort]);

    const paginatedPages = useMemo(() => {
        const start = (currentPage - 1) * limit;
        return filteredPages.slice(start, start + limit);
    }, [filteredPages, currentPage, limit]);

    const totalPages = Math.ceil(filteredPages.length / limit);

    const handleAddPage = () => {
        if (!form.name || !form.title) {
            // Basic validation
            return;
        }

        const newId = Math.max(...pages.map(p => p.id), 0) + 1;
        const baseUrl = "https://www.liveexpert.ai";
        // Clean slug: remove leading slashes
        const cleanSlug = form.slug.replace(/^\/+/, '');
        const newUrl = cleanSlug ? `${baseUrl}/${cleanSlug}` : baseUrl;

        const newPage = {
            id: newId,
            name: form.name,
            title: form.title,
            description: form.description,
            slug: cleanSlug,
            url: newUrl
        };

        setPages([...pages, newPage]);
        setForm({ name: "", title: "", description: "", slug: "" });
    };

    return (
        <div className="flex flex-col xl:flex-row gap-8 animate-in fade-in duration-500">
            {/* Left Column - Add New Page Form */}
            <div className="w-full xl:w-[400px] shrink-0">
                <div className="bg-white rounded-[32px] p-8 border border-gray-100 sticky top-6">
                    <h2 className="text-[18px] font-bold text-gray-800 mb-8">Add new page</h2>
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-[14px] font-semibold text-gray-700">Page Name</label>
                            <input
                                type="text"
                                placeholder="Page Name"
                                className="w-full bg-[#f8f9fa] rounded-xl px-5 py-3 text-[14px] outline-none border border-transparent focus:border-gray-200 transition-all font-medium text-gray-600 placeholder:text-gray-400"
                                value={form.name}
                                onChange={e => setForm({ ...form, name: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[14px] font-semibold text-gray-700">Page Title</label>
                            <input
                                type="text"
                                placeholder="Page Title"
                                className="w-full bg-[#f8f9fa] rounded-xl px-5 py-3 text-[14px] outline-none border border-transparent focus:border-gray-200 transition-all font-medium text-gray-600 placeholder:text-gray-400"
                                value={form.title}
                                onChange={e => setForm({ ...form, title: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[14px] font-semibold text-gray-700">Page Description</label>
                            <textarea
                                placeholder="Page Description"
                                className="w-full bg-[#f8f9fa] rounded-xl px-5 py-3 text-[14px] outline-none border border-transparent focus:border-gray-200 transition-all font-medium text-gray-600 placeholder:text-gray-400 min-h-[120px] resize-none"
                                value={form.description}
                                onChange={e => setForm({ ...form, description: e.target.value })}
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[14px] font-semibold text-gray-700">Page Slug</label>
                            <input
                                type="text"
                                placeholder="Page Slug"
                                className="w-full bg-[#f8f9fa] rounded-xl px-5 py-3 text-[14px] outline-none border border-transparent focus:border-gray-200 transition-all font-medium text-gray-600 placeholder:text-gray-400"
                                value={form.slug}
                                onChange={e => setForm({ ...form, slug: e.target.value })}
                            />
                        </div>
                        <button
                            onClick={handleAddPage}
                            className="w-full py-3 bg-[#1f4e3d] text-white rounded-xl font-bold text-[14px] hover:bg-[#183d30] transition-all shadow-lg shadow-[#1f4e3d]/20 active:scale-[0.98]"
                        >
                            Add new page
                        </button>
                    </div>
                </div>
            </div>

            {/* Right Column - Pages List */}
            <div className="flex-1 min-w-0">
                <div className="bg-white rounded-[32px] p-8 border border-gray-100 min-h-[600px] flex flex-col">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                        <div className="space-y-1">
                            <h2 className="text-[18px] font-bold text-gray-800">Pages</h2>
                        </div>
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
                                    onChange={e => setLimit(Number(e.target.value))}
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
                                        setCurrentPage(1); // Reset page on search
                                    }}
                                />
                                <LuSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                            </div>
                        </div>
                    </div>

                    {/* Table */}
                    <div className="flex-1 overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-50">
                                    <th className="py-4 pl-4 text-left text-[12px] font-bold text-gray-400 uppercase tracking-wider w-16">
                                        <span className="flex items-center justify-center bg-gray-50 w-8 h-8 rounded-lg">#</span>
                                    </th>
                                    <th className="py-4 text-left text-[12px] font-bold text-gray-400 uppercase tracking-wider w-1/3">Name</th>
                                    <th className="py-4 text-left text-[12px] font-bold text-gray-400 uppercase tracking-wider">URL</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {paginatedPages.map((page, index) => (
                                    <tr key={page.id} className="group hover:bg-gray-50/50 transition-colors">
                                        <td className="py-4 pl-4 text-[14px] text-gray-500 font-medium align-middle">
                                            <span className="flex items-center justify-center w-8 h-8 rounded-lg text-gray-400 font-semibold text-[12px]">
                                                {(currentPage - 1) * limit + index + 1}
                                            </span>
                                        </td>
                                        <td className="py-4 text-[14px] text-gray-700 font-bold align-middle">
                                            {page.name}
                                        </td>
                                        <td className="py-4 text-[14px] text-gray-500 align-middle">
                                            <a href={page.url} target="_blank" rel="noreferrer" className="hover:text-[#1f4e3d] hover:underline transition-all flex items-center gap-1">
                                                {page.url}
                                            </a>
                                        </td>
                                    </tr>
                                ))}
                                {paginatedPages.length === 0 && (
                                    <tr>
                                        <td colSpan="3" className="py-12 text-center text-gray-400 text-sm">
                                            <div className="flex flex-col items-center gap-2">
                                                <LuSearch size={24} className="opacity-20" />
                                                <p>No pages found matching "{search}"</p>
                                            </div>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {totalPages > 0 && (
                        <div className="pt-6 mt-6 border-t border-gray-50 flex justify-end gap-2">
                            {Array.from({ length: totalPages }).map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setCurrentPage(i + 1)}
                                    className={`w-9 h-9 rounded-xl flex items-center justify-center text-[13px] font-bold transition-all ${currentPage === i + 1
                                            ? "bg-[#1f4e3d] text-white shadow-lg shadow-[#1f4e3d]/20 scale-110"
                                            : "bg-gray-50 text-gray-500 hover:bg-gray-100"
                                        }`}
                                >
                                    {i + 1}
                                </button>
                            ))}
                            {totalPages > 1 && (
                                <button
                                    onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                                    disabled={currentPage === totalPages}
                                    className="w-9 h-9 rounded-xl flex items-center justify-center bg-white border border-gray-100 text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                >
                                    <LuChevronRight size={16} />
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
