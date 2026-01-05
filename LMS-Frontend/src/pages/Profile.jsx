import DashboardLayout from "../layout/DashboardLayout";
import { useState } from "react";

export default function Profile() {

  const [profile, setProfile] = useState({
    name: "Beesaveni Rupali",
    email: "beesavenirupali@gmail.com",
    role: localStorage.getItem("userRole") || "Student"
  });

  const handleChange = (e) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    alert("Profile updated successfully!");
  };

  return (
    <DashboardLayout>
      <div className="space-y-10">

        {/* Title */}
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Profile</h1>
          <p className="text-gray-500">Manage your account details.</p>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-2xl shadow-md p-6 border max-w-2xl">
          
          {/* Avatar */}
          <div className="flex flex-col items-center gap-3">
            <img
              src={`https://api.dicebear.com/6.x/initials/svg?seed=${profile.name}`}
              alt="avatar"
              className="w-24 h-24 rounded-full border-4 border-blue-400 shadow"
            />
            <p className="text-gray-600 text-sm">( Beesaveni Rupali )</p>
          </div>

          {/* Form */}
          <div className="mt-6 space-y-4">

            <div>
              <label className="text-gray-700 font-medium">Full Name</label>
              <input
                name="name"
                value={profile.name}
                onChange={handleChange}
                className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="text-gray-700 font-medium">Email</label>
              <input
                name="email"
                value={profile.email}
                disabled
                className="w-full mt-1 p-3 border rounded-lg bg-gray-100 cursor-not-allowed"
              />
            </div>

            <div>
              <label className="text-gray-700 font-medium">Role</label>
              <input
                value={profile.role}
                disabled
                className="w-full mt-1 p-3 border rounded-lg bg-gray-100 cursor-not-allowed"
              />
            </div>

          </div>

          {/* Buttons */}
          <div className="mt-6 flex gap-4">
            <button
              onClick={handleSave}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-medium"
            >
              Save Changes
            </button>

            <button className="bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition font-medium">
              Change Password
            </button>
          </div>

        </div>
      </div>
    </DashboardLayout>
  );
}
