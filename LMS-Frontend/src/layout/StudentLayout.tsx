import React, { useState, useEffect } from "react";
import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  HiOutlineMenu,
  HiOutlineUserCircle,
  HiOutlineChatAlt2,
  HiOutlineBell,
  HiOutlineSearch,
  HiOutlineDatabase,
} from "react-icons/hi";
import { api } from "../utils/api";
import { useAuth } from "../context/AuthContext";
import Logo from "../assets/home/logo.png";

export default function StudentLayout() {
  const { logout, switchRole } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const [currency, setCurrency] = useState("INR");
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [notifications, setNotifications] = useState<{ message: string;[key: string]: any }[]>([]);
  const [notifOpen, setNotifOpen] = useState(false);
  const [credits, setCredits] = useState(0);

  /* ================= FETCH CREDITS (BACKEND READY) ================= */
  useEffect(() => {
    const fetchUserCredits = async () => {
      try {
        const res = await api.get("/Credits/balance");
        if (res.data) {
          setCredits(res.data.credits || 0);
        }
      } catch (err) {
        // Fallback for dev/mock
        setCredits(150);
      }
    };
    fetchUserCredits();
  }, []);


  const isActive = (path: string) => location.pathname.startsWith(path);

  // Search Handler
  const [searchInput, setSearchInput] = useState("");
  const searchMap: Record<string, string> = {
    "dashboard": "/student/dashboard",
    "profile": "/student/profile",
    "profile setting": "/student/profile",
    "find tutor": "/find-tutor",
    "tutor": "/find-tutor",
    "favourites": "/student/favourites",
    "favorites": "/student/favourites",
    "invoice": "/student/invoices",
    "invoices": "/student/invoices",
    "courses": "/student/courses",
  };


  const handleSearch = () => {
    const query = searchInput.toLowerCase().trim();
    if (!query) return;

    for (const key in searchMap) {
      if (query.includes(key)) {
        navigate(searchMap[key]);
        setSearchInput("");
        return;
      }
    }

    alert("No matching page found");
  };


  return (
    <div className="h-screen flex bg-white overflow-hidden">

      {/* ================= SIDEBAR ================= */}
      <aside
        className={`fixed lg:static top-0 left-0 z-50 w-64 border-r bg-white h-screen transition-all duration-300 
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-6 py-5 border-b bg-white sticky top-0">
          <Link to="/">
            <img src={Logo} alt="Logo" className="w-28" />
          </Link>
          <button className="lg:hidden" onClick={() => setSidebarOpen(false)}>
            ✕
          </button>
        </div>

        {/* MENU */}
        <div className="p-4 space-y-2 overflow-y-auto">
          {/* Dashboard */}
          <Link
            to="/student/dashboard"
            onClick={() => setSidebarOpen(false)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition
    ${isActive("/student/dashboard")
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
          >
            <img
              src={
                isActive("/student/dashboard")
                  ? "https://img.icons8.com/ios-filled/22/ffffff/dashboard.png"
                  : "https://img.icons8.com/ios-filled/22/808080/dashboard.png"
              }
              className="w-5"
            />
            Dashboard
          </Link>

          {/* Profile Setting */}
          <Link
            to="/student/profile"
            onClick={() => setSidebarOpen(false)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition 
              ${isActive("/student/profile") ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
          >
            <img
              src={
                isActive("/student/profile")
                  ? "https://img.icons8.com/ios-filled/22/ffffff/user.png"
                  : "https://img.icons8.com/ios-filled/22/808080/user.png"
              }
              className="w-5"
            />
            Profile Setting
          </Link>

          {/* Find Tutor */}

          <Link to="/find-tutor"
            onClick={() => setSidebarOpen(false)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition 
    ${isActive("/student/find-tutor")
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
          >

            <img
              src={
                isActive("/student/find-tutor")
                  ? "https://img.icons8.com/ios-filled/22/ffffff/search.png"
                  : "https://img.icons8.com/ios-filled/22/808080/search.png"
              }
              className="w-5"

            />
            Find Tutor
          </Link>



          {/* Favourites */}
          <Link
            to="/student/favourites"
            onClick={() => setSidebarOpen(false)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition 
              ${isActive("/student/favourites") ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
          >
            <img
              src={
                isActive("/student/favourites")
                  ? "https://img.icons8.com/ios-filled/22/ffffff/like.png"
                  : "https://img.icons8.com/ios-filled/22/808080/like.png"
              }
              className="w-5"
            />
            Favourites
          </Link>

          {/* Invoices */}
          <Link
            to="/student/invoices"
            onClick={() => setSidebarOpen(false)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition 
              ${isActive("/student/invoices") ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
          >
            <img
              src={
                isActive("/student/invoices")
                  ? "https://img.icons8.com/ios-filled/22/ffffff/invoice.png"
                  : "https://img.icons8.com/ios-filled/22/808080/invoice.png"
              }
              className="w-5"
            />
            Invoices
          </Link>
        </div>

        {/* SIGN OUT */}
        <button
          onClick={() => {
            logout();
            navigate("/");
          }}
          className="mt-6 mx-4 mb-6 flex items-center gap-3 w-[85%] px-5 py-3 rounded-xl bg-[#FDECEC] text-[#D72A2A] text-sm font-medium hover:bg-[#FBDADA] transition"
        >
          <img src="https://img.icons8.com/ios-filled/20/D72A2A/left.png" alt="logout" className="w-4" />
          Sign out
        </button>
      </aside>

      {/* MOBILE OVERLAY */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ================= MAIN ================= */}
      <div className="flex-1 flex flex-col overflow-hidden">

        {/* TOP NAVBAR */}
        <div className="sticky top-0 z-40 bg-white border-b shadow-sm">

          <div className="flex items-center justify-between px-6  h-[72px] lg:px-12 gap-4">

            {/* Mobile menu button */}
            <button className="lg:hidden p-2 border rounded-md" onClick={() => setSidebarOpen(true)}>
              <HiOutlineMenu className="w-5 h-5" />
            </button>

            <p className="text-sm font-semibold text-gray-700">
              {location.pathname.includes("dashboard") && "Dashboard"}
              {location.pathname.includes("profile") && "Profile Settings"}
              {location.pathname.includes("favourites") && "Favourites"}
              {location.pathname.includes("invoices") && "Invoices"}
              {location.pathname.includes("courses") && "My Courses"}
            </p>

            {/* SEARCH BAR (hidden on mobile, small on tablet) */}
            <div className="hidden sm:flex items-center gap-2 border rounded-xl px-3 h-10 bg-gray-50 flex-1 max-w-[140px] md:max-w-xs transition-all">
              <HiOutlineSearch className="w-4 text-gray-400 shrink-0" />
              <input
                placeholder="Quick search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                className="bg-transparent outline-none flex-1 text-xs md:text-sm"
              />
              <span className="hidden lg:block text-[10px] text-gray-500">Ctrl+K</span>
            </div>

            {/* RIGHT ACTIONS */}
            <div className="flex items-center gap-4 whitespace-nowrap">

              {/* AVAILABLE CREDITS */}
              <div className="hidden md:flex items-center gap-2 px-3 h-10 bg-[#FFF9EB] border border-[#FFEAB6] rounded-xl shadow-sm">
                <div className="w-6 h-6 bg-[#FFB800] rounded-full flex items-center justify-center text-white shadow-inner">
                  <HiOutlineDatabase className="w-3.5 h-3.5" />
                </div>
                <div className="flex flex-col leading-none">
                  <span className="text-[10px] text-[#A67C00] font-bold uppercase tracking-wider">Credits</span>
                  <span className="text-sm font-bold text-[#4B3D1B]">{credits}</span>
                </div>
              </div>

              {/* ✅ Currency works */}
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="border rounded-lg px-3 py-1 text-sm"
              >
                <option value="INR">INR ₹</option>
                <option value="USD">USD $</option>
                <option value="EUR">EUR €</option>
              </select>

              {/* Notification */}
              <div className="relative">
                <button
                  onClick={() => {
                    setNotifOpen(!notifOpen);
                    setOpen(false);
                  }}
                >
                  <HiOutlineBell className="w-5 h-5 text-gray-600 cursor-pointer" />
                </button>

                {notifOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white border rounded-lg shadow-lg z-50 py-2 animate-fadeIn">
                    <div className="px-4 py-2 border-b text-xs font-semibold text-gray-700">
                      Notifications
                    </div>
                    {notifications.length > 0 ? (
                      notifications.map((n, i) => (
                        <div key={i} className="px-4 py-3 border-b last:border-0 hover:bg-gray-50 text-xs text-gray-600">
                          {n.message || "New notification"}
                        </div>
                      ))
                    ) : (
                      <div className="px-4 py-4 text-center text-xs text-gray-500">
                        No new notifications
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Profile Dropdown */}
              <div className="relative">
                <button onClick={() => setOpen(!open)}>
                  <HiOutlineUserCircle className="w-7 h-7 text-indigo-700 cursor-pointer" />
                </button>

                {open && (
                  <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-lg z-50 flex flex-col">
                    <button
                      onClick={() => {
                        navigate("/student/view-profile");
                        setOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                    >
                      View Profile
                    </button>
                  </div>
                )}
              </div>

            </div>

          </div>
        </div>

        {/* PAGE CONTENT */}
        <div className="flex-1 overflow-y-auto px-6 pt-6 pb-10 bg-gray-50">
          <Outlet context={{ currency }} />
        </div>
      </div>
    </div>
  );
}
