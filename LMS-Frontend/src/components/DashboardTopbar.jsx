import { Link } from "react-router-dom";
import logo from "../assets/home/logo.png";

export default function DashboardTopbar() {
  return (
    <header className="w-full bg-white shadow-sm">
      <div className="flex items-center justify-between px-4 py-3 md:px-8">

        {/* Left: Logo + title */}
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center">
            <img src={logo} alt="LiveExpert.ai" className="h-8 object-contain" />
          </Link>

          <div className="hidden sm:block">
            <p className="text-xs text-gray-400">Student</p>
            <p className="text-sm font-semibold text-gray-800">
              Dashboard
            </p>
          </div>
        </div>

        {/* Middle: search box (hide on small screens) */}
        <div className="hidden md:flex flex-1 justify-center px-6">
          <div className="w-full max-w-md">
            <input
              type="text"
              placeholder="Search courses, tutors, topics..."
              className="w-full rounded-full border border-gray-200 bg-gray-50 px-4 py-2 text-sm outline-none 
                         focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Right: currency / language / avatar */}
        <div className="flex items-center gap-4 text-sm">
          <span className="hidden sm:inline text-gray-500">INR ₹</span>
          <span className="hidden sm:inline text-gray-500">En</span>

          {/* Simple avatar with your initial */}
          <button className="h-9 w-9 rounded-full bg-indigo-600 text-white text-sm font-semibold 
                             flex items-center justify-center">
            R
          </button>
        </div>
      </div>
    </header>
  );
}
