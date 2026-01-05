import React, { useState } from "react";
import { LuSearch, LuPlus, LuChevronDown, LuTrash2 } from "react-icons/lu";

export default function AdminBlogsList() {
    const [searchTerm, setSearchTerm] = useState("");

    return (
        <div className="animate-in fade-in duration-500">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <div>
                    <h2 className="text-[22px] font-bold text-gray-800">Manage Blogs</h2>
                    <p className="text-gray-400 text-[13px] mt-1 font-medium">Create, edit and manage your platform articles.</p>
                </div>
                <button className="bg-[#1f4e3d] text-white px-6 py-3 rounded-2xl font-bold text-sm flex items-center gap-2 hover:bg-[#183d30] transition-all shadow-lg shadow-[#1f4e3d]/10">
                    <LuPlus size={18} />
                    Create New Blog
                </button>
            </div>

            <div className="bg-white rounded-[24px] border border-gray-100/60 overflow-hidden shadow-sm">
                <div className="p-8 border-b border-gray-50 flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <h3 className="text-[18px] font-bold text-gray-800">All Blogs (0)</h3>

                    <div className="flex items-center gap-4 w-full md:w-auto">
                        <div className="relative flex-1 md:w-72">
                            <LuSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                type="text"
                                placeholder="Search blogs..."
                                className="w-full bg-[#f8f9fa] rounded-xl pl-12 pr-6 py-2.5 text-[13px] outline-none font-medium"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                </div>

                <div className="p-20 flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-40 h-40 bg-gray-50 rounded-full flex items-center justify-center">
                        <LuPlus className="text-gray-200" size={60} />
                    </div>
                    <p className="text-gray-400 font-medium">No blogs found. Start by creating your first article!</p>
                </div>
            </div>
        </div>
    );
}

export function AdminBlogCategories() {
    return (
        <div className="animate-in fade-in duration-500">
            <h2 className="text-[22px] font-bold text-gray-800 mb-8">Blog Categories</h2>
            <div className="bg-white rounded-[24px] border border-gray-100/60 p-8 shadow-sm">
                <p className="text-gray-400 font-medium">Manage categories for your blog posts here.</p>
            </div>
        </div>
    );
}
