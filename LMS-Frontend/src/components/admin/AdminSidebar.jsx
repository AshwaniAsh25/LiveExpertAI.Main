import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
    LuLayoutDashboard,
    LuLayoutTemplate,
    LuDatabase,
    LuGlobe,
    LuFolder,
    LuCircleArrowUp,
    LuUsers,
    LuShieldCheck,
    LuStar,
    LuPanelLeft,
    LuChevronRight,
    LuLogOut,
    LuChevronDown,
    LuDollarSign,
    LuFileText,
    LuCreditCard,
    LuBold,
    LuTriangleAlert
} from "react-icons/lu";
import logo from "../../assets/home/logo.png";
import { useAuth } from "../../context/AuthContext";

const menuItems = [
    {
        name: "Insights",
        icon: <LuLayoutDashboard />,
        path: "/admin/dashboard"
    },
    {
        name: "Site Management",
        icon: <LuLayoutTemplate />,
        path: "/admin/site-management",
        subItems: [
            { name: "Menus", path: "/admin/site-management/menus" },
            { name: "Global settings", path: "/admin/site-management/settings" },
            { name: "Manage pages", path: "/admin/site-management/pages" },
            { name: "Email templates", path: "/admin/site-management/email-templates" },
            { name: "Notification templates", path: "/admin/site-management/notifications" },
        ]
    },
    {
        name: "Taxonomies",
        icon: <LuDatabase />,
        path: "/admin/taxonomies",
        subItems: [
            { name: "Languages", path: "/admin/taxonomies/languages" },
            { name: "Subjects", path: "/admin/taxonomies/subjects" },
            { name: "Subject groups", path: "/admin/taxonomies/groups" },
        ]
    },
    {
        name: "Language Translations",
        icon: <LuGlobe />,
        path: "/admin/translations"
    },
    {
        name: "Manage Addons",
        icon: <LuFolder />,
        path: "/admin/addons",
        subItems: [
            { name: "Add new addon", path: "/admin/addons/new" },
            { name: "Installed addons", path: "/admin/addons/installed" },
        ]
    },
    {
        name: "Upgrade",
        icon: <LuCircleArrowUp />,
        path: "/admin/upgrade"
    },
    {
        name: "Manage Users",
        icon: <LuUsers />,
        path: "/admin/users",
        subItems: [
            { name: "Manage Admins", path: "/admin/users/admins" },
            { name: "Manage Users", path: "/admin/users/list" },
        ]
    },
    {
        name: "Identity Verification",
        icon: <LuShieldCheck />,
        path: "/admin/verification"
    },
    {
        name: "Reviews",
        icon: <LuStar />,
        path: "/admin/reviews"
    },
    {
        name: "Invoices",
        icon: <LuDollarSign />,
        path: "/admin/invoices"
    },
    {
        name: "Bookings",
        icon: <LuFileText />,
        path: "/admin/bookings"
    },
    {
        name: "Transaction&Payments",
        icon: <LuCreditCard />,
        path: "/admin/financials",
        subItems: [
            { name: "Withdraw requests", path: "/admin/financials/withdraw-requests" },
            { name: "Commission settings", path: "/admin/financials/commission-settings" },
            { name: "Payment methods", path: "/admin/financials/payment-methods" },
        ]
    },
    {
        name: "Manage blogs",
        icon: <LuBold />,
        path: "/admin/blogs",
        subItems: [
            { name: "All blogs", path: "/admin/blogs/list" },
            { name: "Categories", path: "/admin/blogs/categories" },
        ]
    },
    {
        name: "Disputes",
        icon: <LuTriangleAlert />,
        path: "/admin/disputes"
    }
];

export default function AdminSidebar({ isOpen, setIsOpen }) {
    const location = useLocation();
    const { logout } = useAuth();
    const [openDropdown, setOpenDropdown] = useState(null);

    // Auto-expand dropdown if current path is a sub-item
    React.useEffect(() => {
        const activeItem = menuItems.find(item =>
            item.subItems?.some(sub => location.pathname === sub.path)
        );
        if (activeItem) {
            setOpenDropdown(activeItem.name);
        }
    }, [location.pathname]);

    const toggleDropdown = (name) => {
        if (openDropdown === name) {
            setOpenDropdown(null);
        } else {
            setOpenDropdown(name);
        }
    };

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                    onClick={() => setIsOpen(false)}
                ></div>
            )}

            <div className={`
                fixed lg:relative
                w-72 bg-[#f4f6f9] h-screen flex flex-col pt-6 z-50 transition-transform duration-300
                ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
                border-r border-gray-100
            `}>
                {/* Logo Section */}
                <div className="px-6 mb-8 flex items-center justify-between">
                    <Link to="/" onClick={() => setIsOpen(false)}>
                        <img src={logo} alt="LiveExpert" className="h-8 object-contain" />
                    </Link>
                    <button
                        className="text-gray-400 hover:text-gray-600 lg:hidden"
                        onClick={() => setIsOpen(false)}
                    >
                        <LuPanelLeft size={20} />
                    </button>
                </div>

                {/* Menu Area - Scrollable if items overflow */}
                <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto custom-scrollbar pb-6 no-scrollbar">
                    {menuItems.map((item) => {
                        const isActive = location.pathname === item.path || (item.subItems && item.subItems.some(sub => location.pathname === sub.path));
                        const isDropdownOpen = openDropdown === item.name;
                        const hasSubItems = item.subItems && item.subItems.length > 0;

                        return (
                            <div key={item.name} className="flex flex-col">
                                {hasSubItems ? (
                                    <button
                                        onClick={() => toggleDropdown(item.name)}
                                        className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group ${isActive || isDropdownOpen
                                            ? "bg-[#2e524a] text-white shadow-md shadow-gray-200"
                                            : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className={`text-xl ${isActive || isDropdownOpen ? "text-white" : "text-gray-500 group-hover:text-gray-700"}`}>
                                                {item.icon}
                                            </span>
                                            <span className={`text-[15px] font-semibold ${isActive || isDropdownOpen ? "text-white" : ""}`}>
                                                {item.name}
                                            </span>
                                        </div>
                                        {isDropdownOpen ? <LuChevronDown size={18} /> : <LuChevronRight size={18} className="text-gray-400 group-hover:text-gray-600" />}
                                    </button>
                                ) : (
                                    <Link
                                        to={item.path}
                                        onClick={() => {
                                            setIsOpen(false);
                                            setOpenDropdown(null);
                                        }}
                                        className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group ${isActive
                                            ? "bg-[#2e524a] text-white shadow-md shadow-gray-200"
                                            : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                                            }`}
                                    >
                                        <div className="flex items-center gap-3">
                                            <span className={`text-xl ${isActive ? "text-white" : "text-gray-500 group-hover:text-gray-700"}`}>
                                                {item.icon}
                                            </span>
                                            <span className={`text-[15px] font-semibold ${isActive ? "text-white" : ""}`}>
                                                {item.name}
                                            </span>
                                        </div>
                                        {item.hasArrow && <LuChevronRight size={16} className={isActive ? "text-white" : "text-gray-400"} />}
                                    </Link>
                                )}

                                {/* Sub Items */}
                                {hasSubItems && isDropdownOpen && (
                                    <div className="flex flex-col mt-1 space-y-1 animate-in slide-in-from-top-2 duration-200">
                                        {item.subItems.map((sub) => {
                                            const isSubActive = location.pathname === sub.path;
                                            return (
                                                <Link
                                                    key={sub.name}
                                                    to={sub.path}
                                                    onClick={() => setIsOpen(false)}
                                                    className={`px-10 py-2.5 text-[14px] font-medium rounded-xl transition-all ${isSubActive
                                                        ? "bg-[#2e524a] text-white shadow-sm"
                                                        : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"}`}
                                                >
                                                    {sub.name}
                                                </Link>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </nav>

                {/* Bottom Section */}
                <div className="px-4 pb-8 space-y-4 shrink-0">
                    {/* Commission Box */}
                    <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50 flex items-center gap-4">
                        <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center text-xl font-bold">
                            ₹
                        </div>
                        <div>
                            <p className="text-[15px] font-bold text-gray-800">₹ 0.00</p>
                            <p className="text-[11px] text-gray-400 font-medium">Total Earned Commission</p>
                        </div>
                    </div>

                    {/* Logout Button */}
                    <button
                        onClick={logout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#fee2e2] text-[#ef4444] font-bold text-sm hover:bg-[#fecaca] transition-colors"
                    >
                        <LuLogOut size={18} />
                        Logout
                    </button>
                </div>
            </div>
        </>
    );
}
