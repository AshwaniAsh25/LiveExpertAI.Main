import React from "react";
import { Link } from "react-router-dom";
import { HiOutlineBell, HiOutlineSearch } from "react-icons/hi";
import Logo from "../../../assets/home/logo.png";

export default function TutorProfileNavbar({ onSearch }) {
  return (
    <div className="sticky top-0 z-50 bg-white border-b shadow-sm">
      <div className="max-w-[1100px] mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-4">

        {/* Logo */}
        <Link to="/" className="flex-shrink-0">
          <img src={Logo} alt="Logo" className="h-7 sm:h-9" />
        </Link>

        {/* Search */}
        <div className="flex-1 flex justify-center px-2">
          <div className="relative w-full max-w-md">
            <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              placeholder="Search"
              className="w-full pl-9 pr-4 py-1.5 sm:py-2 border rounded-full text-xs sm:text-sm bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              onChange={(e) => onSearch && onSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-2 sm:gap-4 shrink-0">
          <HiOutlineBell className="text-lg sm:text-xl cursor-pointer text-gray-600" />

          <div className="border rounded-lg px-2 sm:px-3 py-1 sm:py-1.5 text-xs sm:text-sm font-bold bg-gray-50 text-gray-700">
            EN
          </div>
        </div>
      </div>
    </div>
  );
}
