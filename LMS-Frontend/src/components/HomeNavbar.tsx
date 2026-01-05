import { Link, useNavigate } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import { IoChevronDown, IoSearch } from "react-icons/io5";
import logo from "../assets/home/logo.png";
import { useAuth } from "../context/AuthContext";

export default function HomeNavbar() {
    const navigate = useNavigate();


    const [openMobileMenu, setOpenMobileMenu] = useState(false);


    const { user, logout } = useAuth();
    const [searchQuery, setSearchQuery] = useState("");




    const handleSearch = (e: any) => {
        if ((e.key === "Enter" || e.type === "click") && searchQuery.trim()) {
            // Different behavior based on user login status
            if (!user) {
                // Guest user: Don't redirect, just stay on home page (no action)
                // Search functionality disabled for non-logged-in users
                return;
            } else if (user.role === "student") {
                // Student: Search across student pages/dashboard
                navigate(`/student/dashboard?search=${encodeURIComponent(searchQuery)}`);
            } else if (user.role === "tutor") {
                // Tutor: Search across tutor pages/dashboard
                navigate(`/tutor/dashboard?search=${encodeURIComponent(searchQuery)}`);
            }
        }
    };

    // Close dropdowns when clicking outside
    useEffect(() => {
        function handleOutsideClick(e: MouseEvent) {

        }

        document.addEventListener("mousedown", handleOutsideClick);
        return () => {
            document.removeEventListener("mousedown", handleOutsideClick);
        };
    }, []);

    return (
        <header
            className="
    fixed top-0 left-0 w-full
    h-[72px]
    bg-gradient-to-br from-[#f3f0ff] via-[#e9e4ff] to-[#f9f7ff]
    shadow-sm
    z-[100]
  "
        >
            <div className="flex justify-between items-center px-6 md:px-12 py-4 gap-4 relative">

                {/* Logo */}
                <Link to="/" className="flex items-center flex-shrink-0">
                    <img src={logo} alt="LiveExpert.ai" className="h-9 object-contain" />
                </Link>

                {/* --- GLOBAL SEARCH BAR (Centered Absolute, Left Icon) --- */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-full max-w-xs group">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-indigo-500 transition-colors pointer-events-none">
                        <IoSearch size={18} />
                    </div>
                    <input
                        type="text"
                        placeholder="Search..."
                        className="w-full bg-white/80 border border-gray-200 backdrop-blur-sm rounded-full py-2.5 pl-10 pr-4 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100 transition-all text-gray-700 placeholder-gray-400 shadow-sm hover:shadow-md"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyDown={handleSearch}
                    />
                </div>

                {/* Desktop Right Side */}
                <div className="hidden md:flex items-center gap-6 flex-shrink-0">
                    {/* Navigation Links */}
                    <Link to="/student/find-tutors" className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors whitespace-nowrap">
                        Find Tutors
                    </Link>
                    <a href="#courses" className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors whitespace-nowrap">
                        Courses
                    </a>
                    <a href="#about" className="text-sm font-medium text-gray-700 hover:text-indigo-600 transition-colors whitespace-nowrap">
                        About Us
                    </a>

                    {/* Auth Buttons */}
                    {!user ? (
                        <>
                            <Link to="/login" className="px-5 py-2 rounded-lg border hover:bg-gray-200 text-sm font-medium whitespace-nowrap">
                                Login
                            </Link>
                            <Link
                                to="/register"
                                className="px-6 py-2 rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 shadow-md text-sm font-medium whitespace-nowrap"
                            >
                                Get Started
                            </Link>
                        </>
                    ) : (
                        <>
                            <Link
                                to={user.role === "tutor" ? "/tutor/dashboard" : "/student/dashboard"}
                                className="px-5 py-2 rounded-lg border border-indigo-600 text-indigo-600 hover:bg-indigo-50 text-sm font-medium whitespace-nowrap"
                            >
                                Dashboard
                            </Link>
                            <button
                                onClick={logout}
                                className="px-6 py-2 rounded-lg text-white bg-red-500 hover:bg-red-600 shadow-md text-sm font-medium whitespace-nowrap"
                            >
                                Logout
                            </button>
                        </>
                    )}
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
            {
                openMobileMenu && (
                    <div className="md:hidden flex flex-col gap-4 bg-white shadow-lg p-6 text-gray-700 font-medium absolute w-full top-[72px] left-0">

                        {/* Mobile Search */}
                        <div className="relative mb-2">
                            <input
                                type="text"
                                placeholder="Search..."
                                className="w-full bg-gray-100 border-none rounded-lg py-2 pl-4 pr-10 text-sm"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                onKeyDown={handleSearch}
                            />
                            <button onClick={handleSearch} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500">
                                <IoSearch size={18} />
                            </button>
                        </div>

                        <Link to="/" className="hover:text-indigo-600">Home</Link>
                        <Link to="/find-tutors" className="hover:text-indigo-600">Find Tutors</Link>
                        <Link to="/about" className="hover:text-indigo-600">About</Link>
                        <Link to="/how-it-works" className="hover:text-indigo-600">How it Works</Link>
                        <Link to="/courses" className="hover:text-indigo-600">Courses</Link>

                        <hr />

                        <div className="flex justify-between text-sm">


                        </div>

                        {!user ? (
                            <>
                                <Link to="/login" className="block text-center border rounded-lg px-4 py-2 hover:bg-gray-100">
                                    Login
                                </Link>
                                <Link
                                    to="/register/student"
                                    className="block text-center bg-indigo-600 text-white rounded-lg px-4 py-2 hover:bg-indigo-700"
                                >
                                    Get Started
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link
                                    to={user.role === "tutor" ? "/tutor/dashboard" : "/student/dashboard"}
                                    className="block text-center border border-indigo-600 text-indigo-600 rounded-lg px-4 py-2 hover:bg-indigo-50"
                                >
                                    Dashboard
                                </Link>
                                <button
                                    onClick={logout}
                                    className="block w-full text-center bg-red-500 text-white rounded-lg px-4 py-2 hover:bg-red-600"
                                >
                                    Logout
                                </button>
                            </>
                        )}
                    </div>
                )
            }
        </header>
    );
}
