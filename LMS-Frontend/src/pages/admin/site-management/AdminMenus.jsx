import React, { useState } from "react";
import {
    LuChevronDown,
    LuPlus
} from "react-icons/lu";

export default function AdminMenus() {
    const [selectedMenu, setSelectedMenu] = useState("");
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const menuOptions = [
        "Footer menu 4",
        "Footer menu 3",
        "Footer menu 2",
        "Footer menu 1",
        "Header menu"
    ];

    const pages = [
        "Home Page",
        "Faq",
        "How it works",
        "About Us",
        "Terms &amp; condition",
        "Privacy Policy"
    ];

    const [selectedPages, setSelectedPages] = useState([]);

    const togglePage = (page) => {
        if (selectedPages.includes(page)) {
            setSelectedPages(selectedPages.filter(p => p !== page));
        } else {
            setSelectedPages([...selectedPages, page]);
        }
    };

    return (
        <div className="animate-in fade-in duration-500 pb-20">
            {/* Main Container */}
            <div className="bg-white rounded-[32px] border border-gray-100 shadow-sm p-8 max-w-6xl mx-auto overflow-hidden">

                {/* Header Row */}
                <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
                    <h2 className="text-[16px] font-bold text-[#000000B3]">Menu Management</h2>

                    <div className="flex items-center gap-3">
                        <button className="flex items-center justify-center gap-2 bg-[#2e524a] text-white px-7 py-2.5 rounded-xl font-bold hover:bg-[#24413b] transition-all text-sm">
                            Add new menu <LuPlus size={18} />
                        </button>

                        <div className="relative group min-w-[180px]">
                            <button
                                onClick={() => setIsMenuOpen(!isMenuOpen)}
                                className="w-full flex items-center justify-between bg-gray-50 border border-gray-100 px-5 py-2.5 rounded-xl text-[13px] text-gray-400 hover:bg-gray-100 transition-all font-medium"
                            >
                                <span>{selectedMenu || "Select menu to edit"}</span>
                                <LuChevronDown className={`transition-transform duration-300 ml-2 ${isMenuOpen ? "rotate-180" : ""}`} />
                            </button>

                            {isMenuOpen && (
                                <div className="absolute right-0 mt-2 w-full bg-white border border-gray-100 rounded-xl shadow-xl z-50 p-2 animate-in fade-in zoom-in-95 duration-200">
                                    {menuOptions.map(opt => (
                                        <button
                                            key={opt}
                                            onClick={() => {
                                                setSelectedMenu(opt);
                                                setIsMenuOpen(false);
                                            }}
                                            className={`w-full text-left px-4 py-2.5 rounded-lg text-[13px] font-medium transition-colors ${selectedMenu === opt ? "bg-gray-50 text-gray-900" : "text-gray-500 hover:bg-gray-50"}`}
                                        >
                                            {opt}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Section Flow */}
                <div className="space-y-6">

                    {/* Pages Section */}
                    <div className="bg-[#f9fafb] rounded-[24px] p-6 border border-gray-100/50">
                        <h3 className="text-[15px] font-bold text-[#4b5563] mb-5">Pages</h3>
                        <div className="bg-white rounded-[16px] border border-gray-100/30 overflow-hidden shadow-sm shadow-black/[0.01]">
                            {pages.map((page, idx) => (
                                <label key={idx} className="flex items-center gap-4 px-6 py-4 cursor-pointer group hover:bg-gray-50/50 transition-all border-b border-gray-50 last:border-0">
                                    <div className="relative flex items-center shadow-sm rounded-lg overflow-hidden">
                                        <input
                                            type="checkbox"
                                            checked={selectedPages.includes(page)}
                                            onChange={() => togglePage(page)}
                                            className="peer h-[22px] w-[22px] cursor-pointer appearance-none rounded-lg border-2 border-gray-100 checked:bg-[#2e524a] checked:border-[#2e524a] transition-all bg-white"
                                        />
                                        <svg className="absolute h-3.5 w-3.5 text-white opacity-0 peer-checked:opacity-100 left-1 pointer-events-none" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="4">
                                            <path d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <span className="text-[16px] font-medium text-gray-400 group-hover:text-gray-600 transition-colors">{page}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Custom URL Section */}
                    <div className="bg-[#f9fafb] rounded-[24px] p-8 border border-gray-100/50">
                        <h3 className="text-[16px] font-bold text-[#4b5563] mb-6">Custom URL</h3>
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-[13px] font-bold text-gray-500 ml-1">Add label</label>
                                <input
                                    type="text"
                                    placeholder="Add label"
                                    className="w-full bg-white border border-gray-100 rounded-[16px] px-6 py-4 outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 text-[15px] text-gray-600 transition-all shadow-sm"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[13px] font-bold text-gray-500 ml-1">Enter URL</label>
                                <input
                                    type="text"
                                    placeholder="Enter URL"
                                    className="w-full bg-white border border-gray-100 rounded-[16px] px-6 py-4 outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 text-[15px] text-gray-600 transition-all shadow-sm"
                                />
                            </div>
                            <button className="bg-white border border-gray-100 text-gray-400 px-8 py-3 rounded-xl font-bold text-[13px] hover:bg-gray-50 hover:text-gray-600 transition-all shadow-sm">
                                Add to menu
                            </button>
                        </div>
                    </div>

                    {/* Menu Details Section */}
                    <div className="bg-[#f9fafb] rounded-[24px] p-8 border border-gray-100/50">
                        <div className="space-y-8">
                            <div className="space-y-3">
                                <h3 className="text-[16px] font-bold text-[#4b5563] ml-1">Menu title</h3>
                                <input
                                    type="text"
                                    placeholder="Menu title"
                                    className="w-full bg-white border border-gray-100 rounded-[16px] px-6 py-4 outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 text-[15px] text-gray-600 transition-all shadow-sm"
                                />
                            </div>

                            <div className="space-y-4">
                                <h3 className="text-[16px] font-bold text-[#4b5563] ml-1">Select menu position</h3>
                                <div className="flex flex-col sm:flex-row gap-8 ml-1">
                                    <label className="flex items-center gap-4 cursor-pointer group">
                                        <div className="relative flex items-center justify-center">
                                            <input type="radio" name="position" className="peer w-6 h-6 appearance-none border-2 border-gray-200 rounded-full checked:border-[#2e524a] transition-all" />
                                            <div className="absolute w-3 h-3 bg-[#2e524a] rounded-full scale-0 peer-checked:scale-100 transition-transform"></div>
                                        </div>
                                        <span className="text-[15px] font-bold text-gray-400 group-hover:text-gray-700">Add this menu to the header</span>
                                    </label>
                                    <label className="flex items-center gap-4 cursor-pointer group">
                                        <div className="relative flex items-center justify-center">
                                            <input type="radio" name="position" className="peer w-6 h-6 appearance-none border-2 border-gray-200 rounded-full checked:border-[#2e524a] transition-all" />
                                            <div className="absolute w-3 h-3 bg-[#2e524a] rounded-full scale-0 peer-checked:scale-100 transition-transform"></div>
                                        </div>
                                        <span className="text-[15px] font-bold text-gray-400 group-hover:text-gray-700">Add this menu to the footer</span>
                                    </label>
                                </div>
                            </div>
                        </div>

                        {/* Save Button Bar */}
                        <div className="bg-[#f0f3f4]/50 p-8 rounded-[24px] mt-10">
                            <button className="bg-[#2e524a] text-white px-12 py-4 rounded-xl font-bold hover:bg-[#24413b] transition-all shadow-sm">
                                Save menu
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
