import React from "react";
import { useNavigate } from "react-router-dom";
import { FaCheckCircle, FaTimesCircle, FaStar } from "react-icons/fa";
import { PiMoneyDuotone } from "react-icons/pi";
import { IoBarChartSharp } from "react-icons/io5";

export default function TutorSubscriptionPopup({ onClose }) {
  const navigate = useNavigate();
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm z-50 p-4 
    overflow-y-auto flex justify-center items-start">

      {/* POPUP CARD SMALLER SIZE */}
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl p-6 relative animate-fadeIn">

        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-600 text-2xl hover:text-black transition"
        >
          ✕
        </button>

        {/* HEADER */}
        <h2 className="text-center text-xl font-semibold text-gray-900">
          Choose your tutor plan
        </h2>
        <p className="text-center text-gray-600 text-sm mt-1 mb-6">
          Select the Subscription tier that best fits your teaching goals
        </p>

        {/* GRID OF PLANS */}
        <div className="grid md:grid-cols-3 gap-6">

          {/* FREE PLAN */}
          <div className="bg-white border rounded-xl p-5 shadow-md hover:shadow-lg transition">
            <h3 className="text-center text-md font-semibold">Without Subscription</h3>
            <p className="text-center text-orange-500 font-bold mt-1">Free</p>

            <div className="mt-4 space-y-2 text-gray-700 text-sm">
              <p className="flex items-center gap-2">
                <FaCheckCircle className="text-green-500" /> One session per month
              </p>
              <p className="flex items-center gap-2">
                <FaCheckCircle className="text-green-500" /> Create session link
              </p>
              <p className="flex items-center gap-2">
                <FaTimesCircle className="text-red-500" /> No Payment Gateway Access
              </p>
              <p className="flex items-center gap-2">
                <FaTimesCircle className="text-red-500" /> Restricted Reports
              </p>
            </div>

            <button
              onClick={() => onClose()}
              className="w-full mt-6 py-2 bg-orange-400 hover:bg-orange-500 text-white rounded-lg transition text-sm"
            >
              Start with Free Plan
            </button>
          </div>

          {/* SIX MONTHS PLAN */}
          <div className="bg-white border rounded-xl p-5 shadow-md hover:shadow-lg transition">
            <h3 className="text-center text-md font-semibold">One Month Plan</h3>

            <p className="text-center text-blue-700 font-bold text-lg mt-1">
              ₹199 <span className="text-xs text-gray-500">/ 1 month</span>
            </p>

            <div className="mt-7 space-y-2 text-gray-700 text-sm">
              <p className="flex items-center gap-2">
                <FaStar className="text-yellow-500" /> Unlimited Sessions
              </p>

              <p className="flex items-center gap-2">
                <FaCheckCircle className="text-green-500" /> Create Session Link
              </p>

              <p className="flex items-center gap-2">
                <PiMoneyDuotone className="text-gray-800 text-lg" />
                Payment Gateway Link
              </p>

              <p className="flex items-center gap-2">
                <IoBarChartSharp className="text-green-600 text-lg" />
                Standard Reports
              </p>
            </div>

            <button
              onClick={() => navigate("/payment")}
              className="w-full mt-7 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition text-sm"
            >
              Subscribe
            </button>
          </div>

          {/* ONE YEAR PLAN */}
          <div className="bg-white border rounded-xl p-5 shadow-md hover:shadow-lg transition">
            <h3 className="text-center text-md font-semibold">Six Months Plan</h3>

            <p className="text-center text-green-600 font-bold text-lg mt-1">
              ₹1199 <span className="text-xs text-gray-500">/ 6 Months</span>
            </p>

            <div className="mt-4 space-y-2 text-gray-700 text-sm">
              <p className="flex items-center gap-2">
                <FaStar className="text-yellow-500" /> Unlimited Sessions
              </p>

              <p className="flex items-center gap-2">
                <FaCheckCircle className="text-green-500" /> Create Session Link
              </p>

              <p className="flex items-center gap-2">
                <PiMoneyDuotone className="text-gray-800 text-lg" />
                Payment Gateway Link
              </p>

              <p className="flex items-center gap-2 text-sm">
                Priority Support + Detailed Reports
              </p>
            </div>

            <button
              onClick={() => navigate("/payment")}
              className="w-full mt-5 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition text-sm"
            >
              Subscribe
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
