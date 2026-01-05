import React, { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import AdminSidebar from "../components/admin/AdminSidebar";
import { LuMenu, LuPanelLeft } from "react-icons/lu";

export default function AdminLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const location = useLocation();

    // Function to get the page title from the path
    const getPageTitle = () => {
        const path = location.pathname;
        const breadcrumb = (parent: string, child: string) => (
            <div className="flex items-center gap-2">
                <span>{parent}</span>
                <span className="text-gray-300 text-sm font-normal">/</span>
                <span className="text-gray-500 font-medium">{child}</span>
            </div>
        );

        if (path.includes("dashboard")) return "Insights";

        // Site Management
        if (path.includes("site-management/menus")) return breadcrumb("Insights", "Manage menus");
        if (path.includes("site-management/settings")) return breadcrumb("Insights", "Global settings");
        if (path.includes("site-management/pages")) return breadcrumb("Insights", "Manage pages");
        if (path.includes("site-management/email-templates")) return breadcrumb("Insights", "Email templates");
        if (path.includes("site-management/notifications")) return breadcrumb("Insights", "Notification templates");
        if (path.includes("site-management")) return "Site Management";

        // Taxonomies
        if (path.includes("taxonomies/languages")) return breadcrumb("Insights", "Languages");
        if (path.includes("taxonomies/subjects")) return breadcrumb("Insights", "Subjects");
        if (path.includes("taxonomies/groups")) return breadcrumb("Insights", "Subject groups");
        if (path.includes("taxonomies")) return "Taxonomies";

        if (path.includes("translations")) return "Language Translations";
        if (path.includes("addons")) return "Manage Addons";
        if (path.includes("upgrade")) return "Upgrade";

        // Users
        if (path.includes("users/list")) return breadcrumb("Insights", "Users");
        if (path.includes("users/admins")) return breadcrumb("Insights", "Admins");
        if (path.includes("users")) return "Manage Users";

        if (path.includes("verification")) return "Identify Verification";
        if (path.includes("reviews")) return "Reviews";
        if (path.includes("invoices")) return "Invoices";
        if (path.includes("bookings")) return "Bookings";
        if (path.includes("disputes")) return "Disputes";

        // Financials
        if (path.includes("financials/withdraw-requests")) return breadcrumb("Insights", "Withdraw requests");
        if (path.includes("financials/commission-settings")) return breadcrumb("Insights", "Commission settings");
        if (path.includes("financials/payment-methods")) return breadcrumb("Insights", "Payment methods");
        if (path.includes("financials")) return "Transaction & Payments";

        // Blogs
        if (path.includes("blogs/list")) return breadcrumb("Insights", "Manage Blogs");
        if (path.includes("blogs/categories")) return breadcrumb("Insights", "Categories");
        if (path.includes("blogs")) return "Manage blogs";

        return "Admin Panel";
    };

    return (
        <div className="flex h-screen w-screen overflow-hidden bg-[#f4f6f9] admin-font">
            {/* Sidebar - Fixed/Relative handled internally by component */}
            <AdminSidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />

            {/* Right Side Container */}
            <div className="flex-1 flex flex-col min-w-0">

                {/* Fixed Navbar */}
                <header className="h-20 flex items-center justify-between px-6 lg:px-10 shrink-0">
                    <div className="flex items-center gap-6">
                        {/* Desktop Sidebar Toggle Icon Placeholder/Decoration as seen in screenshots */}
                        <div className="hidden lg:flex p-3 bg-gray-100/50 rounded-2xl text-gray-500">
                            <LuPanelLeft size={20} />
                        </div>

                        <div className="text-[17px] font-bold text-[#000000B3]">{getPageTitle()}</div>
                    </div>

                    <div className="flex items-center gap-4">
                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsSidebarOpen(true)}
                            className="lg:hidden p-2 text-gray-600 hover:bg-gray-200 rounded-lg"
                        >
                            <LuMenu size={24} />
                        </button>

                        {/* Optional Right Icons for Navbar could go here, but screenshots show the logo again on the far right sometimes? 
                  Image 1 shows the LE logo on the right too. */}
                        <div className="hidden sm:block">
                            <img src="/src/assets/home/logo.png" alt="logo" className="h-6 opacity-80" />
                        </div>
                    </div>
                </header>

                {/* Scrollable Content Container */}
                <main className="flex-1 overflow-y-auto px-6 lg:px-10 pb-10">
                    {/* The big white container shown in screenshots */}
                    <div className="bg-white rounded-[32px] lg:rounded-[40px] shadow-sm border border-gray-100 p-6 lg:p-10 min-h-full">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
}
