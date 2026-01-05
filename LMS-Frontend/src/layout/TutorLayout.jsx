import { useState } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import Logo from "../assets/home/logo.png";

export default function TutorLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  // Helper function to check if link is active
  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-white flex">
      {/* ================= SIDEBAR ================= */}
      <aside
        className={`fixed lg:static top-0 left-0 z-50 h-full w-64 border-r bg-white transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          }`}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-6 py-5 border-b">
          <Link to="/">
            <img src={Logo} alt="Logo" className="w-28" />
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-gray-500"
          >
            ✕
          </button>
        </div>

        {/* Menu */}
        <div className="mt-4 px-4 space-y-3">
          <Link
            to="/tutor/dashboard"
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition ${isActive("/tutor/dashboard")
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
          >
            <img src="https://img.icons8.com/ios-filled/22/808080/menu.png" className="w-5" />
            Dashboard
          </Link>

          <Link
            to="/tutor/profile"
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition ${isActive("/tutor/profile")
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
          >
            <img src="https://img.icons8.com/ios-filled/22/808080/user.png" className="w-5" />
            Profile
          </Link>

          <Link
            to="/tutor/settings"
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition ${isActive("/tutor/settings") || location.pathname.startsWith("/tutor/settings")
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
          >
            <img src="https://img.icons8.com/ios-filled/22/808080/user.png" className="w-5" />
            Profile Settings
          </Link>

          <Link
            to="/tutor/bookings"
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg cursor-pointer transition ${isActive("/tutor/bookings")
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
          >
            <img src="https://img.icons8.com/ios-filled/22/808080/time-machine.png" className="w-5" />
            Manage Booking
          </Link>
        </div>
      </aside>

      {/* ================= MAIN CONTENT ================= */}
      <main className="flex-1 overflow-auto">
        {/* Mobile menu toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden p-4 text-gray-600"
        >
          ☰ Menu
        </button>

        {/* Page content via Outlet */}
        <Outlet />
      </main>
    </div>
  );
}
