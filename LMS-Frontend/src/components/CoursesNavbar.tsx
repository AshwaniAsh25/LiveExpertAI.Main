import { Link, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { IoChevronDown, IoSearch } from "react-icons/io5";
import logo from "../assets/home/logo.png";

export default function CoursesNavbar() {
    const navigate = useNavigate();
    const [openTopics, setOpenTopics] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const topicsRef = useRef<HTMLDivElement>(null);
    const [openMobileMenu, setOpenMobileMenu] = useState(false);

    const handleSearch = (e: any) => {
        if ((e.key === "Enter" || e.type === "click") && searchQuery.trim()) {
            // Update URL with search query to filter courses on this page
            navigate(`/available-courses?search=${encodeURIComponent(searchQuery)}`);
        }
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleOutsideClick(e: MouseEvent) {
            if (topicsRef.current && !topicsRef.current.contains(e.target as Node)) {
                setOpenTopics(false);
            }
        }
        document.addEventListener("mousedown", handleOutsideClick);
        return () => document.removeEventListener("mousedown", handleOutsideClick);
    }, []);

    return (
        <header className="fixed top-0 left-0 w-full h-[72px] bg-white shadow-sm z-[100]">
            <div className="flex justify-between items-center px-6 md:px-12 py-4 gap-4 relative">

                {/* Logo */}
                <div className="flex-1 flex items-center justify-start">
                    <Link to="/" className="flex items-center flex-shrink-0">
                        <img src={logo} alt="LiveExpert.ai" className="h-9 object-contain" />
                    </Link>
                </div>

                {/* Center: Global Search Bar */}
                <div className="hidden md:flex w-[320px] relative group mx-4">
                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-full bg-white/80 border border-gray-200 backdrop-blur-sm rounded-full py-2.5 pl-6 pr-10 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all text-gray-700 placeholder-gray-400 shadow-sm hover:shadow-md"
                        value={searchQuery}
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            // Auto-refresh when search is cleared
                            if (e.target.value.trim() === "") {
                                navigate('/available-courses');
                            }
                        }}
                        onKeyDown={handleSearch}
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 transition-colors pointer-events-none">
                        <IoSearch size={18} />
                    </div>
                </div>

                {/* Desktop Right Side (Only Topics) */}
                <div className="hidden md:flex flex-1 items-center justify-end gap-4 flex-shrink-0">
                    {/* Topics Dropdown */}
                    <div className="relative" ref={topicsRef}>
                        <button
                            onClick={() => setOpenTopics(!openTopics)}
                            className="flex items-center gap-1 text-gray-700 hover:text-indigo-600 font-medium whitespace-nowrap"
                        >
                            Topics <IoChevronDown size={16} />
                        </button>
                        {openTopics && (
                            <div className="absolute right-0 mt-2 w-48 bg-white shadow-lg border rounded-lg py-2 animate-fadeIn text-sm z-50">
                                <div onClick={() => { setOpenTopics(false); navigate('/available-courses'); }} className="block px-4 py-2 hover:bg-gray-50 text-gray-700 cursor-pointer">All Courses</div>
                                <div onClick={() => { setOpenTopics(false); navigate('/available-courses?topic=Development'); }} className="px-4 py-2 hover:bg-gray-50 cursor-pointer text-gray-700">Development</div>
                                <div onClick={() => { setOpenTopics(false); navigate('/available-courses?topic=Design'); }} className="px-4 py-2 hover:bg-gray-50 cursor-pointer text-gray-700">Design</div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-2xl"
                    onClick={() => setOpenMobileMenu(!openMobileMenu)}
                >
                    ☰
                </button>
            </div>

            {/* Mobile Menu */}
            {openMobileMenu && (
                <div className="md:hidden flex flex-col gap-4 bg-white shadow-lg p-6 text-gray-700 font-medium absolute w-full top-[72px] left-0">
                    <Link to="/" className="hover:text-indigo-600">Home</Link>
                    <Link to="/courses" className="hover:text-indigo-600">Courses</Link>
                </div>
            )}
        </header>
    );
}
