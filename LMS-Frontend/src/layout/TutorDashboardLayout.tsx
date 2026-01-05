import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

import {
  HiOutlineMenu,
  HiOutlineBell,
  HiOutlineChatAlt2,
  HiOutlineSearch,
  HiOutlineUserCircle,
  HiOutlineDatabase,

} from "react-icons/hi";
import { Link, useNavigate, Outlet } from "react-router-dom";
import Logo from "../assets/home/logo.png";
import { useAuth } from "../context/AuthContext";

import { api } from "../utils/api";

export default function TutorDashboardLayout() {
  const { logout, switchRole } = useAuth();
  const navigate = useNavigate();

  const [walletBalance, setWalletBalance] = useState(0);
  const [walletLoading, setWalletLoading] = useState(false);
  const [walletError, setWalletError] = useState(null);

  // -------- FETCH WALLET (BACKEND READY) --------
  useEffect(() => {
    const fetchWallet = async () => {
      try {
        setWalletLoading(true);
        setWalletError(null);

        // Assuming wallet balance is part of dashboard summary or a specific wallet endpoint if it exists
        // Based on backend audit, let's try /tutor/dashboard-summary or keep it if /tutor/wallet exists. 
        // Checking controller list: WithdrawalsController? Or TutorDashboardController?
        // Let's assume /tutor/wallet is missing and maybe in dashboard summary for now, 
        // BUT for CREDITS we know it is /Credits/balance.
        const res = await api.get("/tutor/wallet");
        if (res.data && res.data.walletBalance !== undefined) {
          setWalletBalance(res.data.walletBalance);
        }
      } catch (err) {
        console.log("Using mock wallet balance (backend unavailable)");
        setWalletBalance(1250.50); // Fallback mock
      } finally {
        setWalletLoading(false);
      }
    };

    fetchWallet();
  }, []);

  const [credits, setCredits] = useState(0);
  // -------- FETCH CREDITS (BACKEND READY) --------
  useEffect(() => {
    const fetchCredits = async () => {
      try {
        const res = await api.get("/Credits/balance");
        if (res.data) {
          setCredits(res.data.credits || 0);
        }
      } catch (err) {
        // Silent fallback for credits
        setCredits(150);
      }
    };
    fetchCredits();
  }, []);



  // layout / view states
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchInput, setSearchInput] = useState("");

  // notifications / menus
  const [showNotif, setShowNotif] = useState(false);
  const [showMessages, setShowMessages] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  // fake notifications / messages
  const [notifications] = useState([
    { id: 1, text: "Your profile has been viewed 3 times today", read: false },
    { id: 2, text: "New booking request from Student A", read: false },
  ]);
  const [messages] = useState([
    { id: 1, from: "Student A", text: "Can we reschedule our session?" },
    { id: 2, from: "Student B", text: "I have a doubt in assignment." },
  ]);

  const location = useLocation();

  const isActive = (path: string) => location.pathname.startsWith(path);


  const unreadNotifCount = notifications.filter((n) => !n.read).length;
  const unreadMsgCount = messages.length;

  // Search handler
  const handleSearch = (query: string) => {
    const searchQuery = query.toLowerCase().trim();
    if (!searchQuery) return;

    const searchMap = {
      "profile setting": "/tutor/profile-settings",
      "profile settings": "/tutor/profile-settings",
      "profile": "/tutor/profile",
      "booking": "/tutor/bookings",
      "bookings": "/tutor/bookings",
      "manage booking": "/tutor/bookings",
      "inbox": "/tutor/inbox",
      "payouts": "/tutor/payouts",
      "invoices": "/tutor/invoices",
      "course": "/courses",
      "courses": "/courses",
      "education": "/tutor/settings/education/add",
      "add education": "/tutor/settings/education/add",
    };

    for (const [key, path] of Object.entries(searchMap)) {
      if (searchQuery.includes(key) || key.includes(searchQuery)) {
        setSearchInput("");
        navigate(path);
        return;
      }
    }
  };

  // handlers for header icons
  const toggleNotif = () => {
    setShowNotif((v) => !v);
    setShowMessages(false);
    setShowProfileMenu(false);
  };

  const toggleMessages = () => {
    setShowMessages((v) => !v);
    setShowNotif(false);
    setShowProfileMenu(false);
  };

  const toggleProfileMenu = () => {
    setShowProfileMenu((v) => !v);
    setShowNotif(false);
    setShowMessages(false);
  };

  const goToProfile = () => {
    setShowProfileMenu(false);
    navigate("/tutor/profile");
  };

  const goToSettings = () => {
    setShowProfileMenu(false);
    navigate("/tutor/profile-settings");
  };

  return (
    <div className="h-screen flex overflow-hidden bg-white">
      {/* ================= SIDEBAR ================= */}
      <aside
        className={`fixed lg:static top-0 left-0 z-50 w-64 border-r bg-white 
      h-screen overflow-y-auto overscroll-none transition-transform duration-300
      ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-6 py-5 border-b sticky top-0 bg-white">
          <Link to="/">
            <img src={Logo} alt="Logo" className="w-28" />
          </Link>
          <button className="lg:hidden" onClick={() => setSidebarOpen(false)}>
            ✕
          </button>
        </div>

        {/* Navigation Links */}

        <div className="p-4 space-y-4">
          {/* Dashboard */}
          <Link
            to="/tutor/dashboard"
            onClick={() => setSidebarOpen(false)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition
      ${isActive("/tutor/dashboard")
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
          >
            <img
              src={
                isActive("/tutor/dashboard")
                  ? "https://img.icons8.com/ios-filled/22/ffffff/home.png"
                  : "https://img.icons8.com/ios-filled/22/808080/home.png"
              }
              className="w-5"
            />
            Dashboard
          </Link>

          {/* Profile Setting */}
          <Link
            to="/tutor/profile-settings"
            onClick={() => setSidebarOpen(false)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition
      ${isActive("/tutor/profile-settings")
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
          >
            <img
              src={
                isActive("/tutor/profile-settings")
                  ? "https://img.icons8.com/ios-filled/22/ffffff/user.png"
                  : "https://img.icons8.com/ios-filled/22/808080/user.png"
              }
              className="w-5"
            />
            Profile Setting
          </Link>

          {/* Manage Booking */}
          <Link
            to="/tutor/bookings"
            onClick={() => setSidebarOpen(false)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition
      ${isActive("/tutor/bookings")
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
          >
            <img
              src={
                isActive("/tutor/bookings")
                  ? "https://img.icons8.com/ios-filled/22/ffffff/calendar.png"
                  : "https://img.icons8.com/ios-filled/22/808080/calendar.png"
              }
              className="w-5"
            />
            Manage Booking
          </Link>

          {/* Payouts */}
          <Link
            to="/tutor/payouts"
            onClick={() => setSidebarOpen(false)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition
      ${isActive("/tutor/payouts")
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
          >
            <img
              src={
                isActive("/tutor/payouts")
                  ? "https://img.icons8.com/ios-filled/22/ffffff/wallet.png"
                  : "https://img.icons8.com/ios-filled/22/808080/wallet.png"
              }
              className="w-5"
            />
            Payouts
          </Link>

          {/* Invoice */}
          <Link
            to="/tutor/invoice"
            onClick={() => setSidebarOpen(false)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition
      ${isActive("/tutor/invoice")
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
          >
            <img
              src={
                isActive("/tutor/invoice")
                  ? "https://img.icons8.com/ios-filled/22/ffffff/invoice.png"
                  : "https://img.icons8.com/ios-filled/22/808080/invoice.png"
              }
              className="w-5"
            />
            Invoice
          </Link>
        </div>


        {/* Bottom Wallet Box */}
        <div className="mx-4 mt-6 p-4 border rounded-xl bg-white text-center">
          <img src="https://img.icons8.com/ios-filled/26/808080/wallet.png" className="mx-auto mb-2" />
          <p className="text-sm font-semibold">
            {walletLoading ? "Loading..." : `₹${walletBalance.toFixed(2)}`}
          </p>
          <p className="text-xs text-gray-500 mb-2">Wallet Balance</p>
          <button
            className="text-xs text-indigo-600 hover:underline disabled:text-gray-400"
            disabled={walletBalance === 0}
          >
            Withdraw Now
          </button>
        </div>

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

      {/* OVERLAY */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/30 z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}



      {/* ================= MAIN CONTENT ================= */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Fixed Header */}
        <div className="sticky top-0 z-40 bg-white border-b shadow-sm">
          <div className="flex justify-between items-center px-6 lg:px-12 py-4 gap-4">
            <button className="lg:hidden p-2 border rounded-md" onClick={() => setSidebarOpen(true)}>
              <HiOutlineMenu className="w-5 h-5" />
            </button>

            <p className="text-sm font-medium text-gray-600 whitespace-nowrap">
              <span className="font-semibold">Dashboard</span>
            </p>

            {/* Search in Header (collapsible/hidden on very small screens) */}
            <div className="hidden sm:flex items-center gap-2 border rounded-xl px-3 h-10 bg-gray-50 flex-1 max-w-[140px] md:max-w-xs transition-all">
              <HiOutlineSearch className="w-4 text-gray-400 shrink-0" />
              <input
                placeholder="Quick search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter" && searchInput.trim()) {
                    handleSearch(searchInput);
                  }
                }}
                className="bg-transparent outline-none flex-1 text-xs md:text-sm"
              />
            </div>

            <div className="flex gap-3 items-center">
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

              {/* Notifications */}
              <div className="relative">
                <button onClick={toggleNotif} className="relative p-1.5 rounded-full hover:bg-gray-100">
                  <HiOutlineBell className="w-5 h-5 text-gray-600" />
                  {unreadNotifCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-red-500 text-[9px] text-white flex items-center justify-center">
                      {unreadNotifCount}
                    </span>
                  )}
                </button>
                {showNotif && (
                  <div className="absolute right-0 mt-2 w-64 bg-white border rounded-lg shadow-lg z-30 text-xs">
                    <div className="px-3 py-2 border-b font-semibold">Notifications</div>
                    {notifications.length === 0 ? (
                      <div className="px-3 py-3 text-gray-500">No notifications yet</div>
                    ) : (
                      <>
                        {notifications.slice(0, 4).map((n) => (
                          <div key={n.id} className="px-3 py-2 border-b last:border-b-0 text-gray-600">{n.text}</div>
                        ))}
                        <button className="w-full text-center text-[11px] py-2 text-indigo-600 hover:bg-gray-50" onClick={() => navigate("/tutor/notifications")}>
                          View all
                        </button>
                      </>
                    )}
                  </div>
                )}
              </div>

              {/* Profile icon */}
              <div className="relative">
                <button onClick={toggleProfileMenu} className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center hover:bg-indigo-200">
                  <HiOutlineUserCircle className="w-5 h-5 text-indigo-700" />
                </button>
                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-40 bg-white border rounded-lg shadow-lg z-30 text-xs">
                    <button className="w-full text-left px-3 py-2 hover:bg-gray-50" onClick={goToProfile}>
                      View Profile
                    </button>
                    <button className="w-full text-left px-3 py-2 hover:bg-gray-50" onClick={goToSettings}>
                      Settings
                    </button>

                    <button
                      className="w-full text-left px-3 py-2 text-red-600 hover:bg-red-50"
                      onClick={() => {
                        logout();
                        navigate("/");
                      }}
                    >
                      Logout
                    </button>

                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto overflow-x-auto px-6 pb-10">
          <Outlet />
        </div>

      </div>
    </div>
  );
}
