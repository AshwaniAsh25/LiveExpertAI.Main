// src/pages/student/Profile.jsx
import { useState } from "react";
import PersonalDetails from "./PersonalDetails";
import AccountSettings from "./AccountSettings";

export default function Profile() {
  const [activeTab, setActiveTab] = useState("personal");

  return (
    <div className="bg-white rounded-2xl border shadow-sm w-full">

      {/* TABS */}
      <div className="flex justify-center gap-4 border-b p-4">
        <button
          onClick={() => setActiveTab("personal")}
          className={`px-6 py-2 rounded-lg text-sm ${
            activeTab === "personal"
              ? "bg-indigo-600 text-white"
              : "bg-gray-100"
          }`}
        >
          Personal Details
        </button>

        <button
          onClick={() => setActiveTab("account")}
          className={`px-6 py-2 rounded-lg text-sm ${
            activeTab === "account"
              ? "bg-indigo-600 text-white"
              : "bg-gray-100"
          }`}
        >
          Account Settings
        </button>
      </div>

      {/* CONTENT */}
      <div className="p-6">
        {activeTab === "personal" && <PersonalDetails />}
        {activeTab === "account" && <AccountSettings />}
      </div>
    </div>
  );
}
