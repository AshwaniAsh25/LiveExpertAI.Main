import React from "react";
import { useNavigate } from "react-router-dom";
import { FaCheckCircle, FaTimesCircle, FaStar } from "react-icons/fa";
import { PiMoneyDuotone } from "react-icons/pi";
import { IoBarChartSharp } from "react-icons/io5";

export default function StudentSubscriptionPopup({ onClose }) {
    const navigate = useNavigate();

    const handleSubscribe = (plan) => {
        navigate("/payment", {
            state: {
                plan: {
                    title: plan.title,
                    price: plan.price,
                    originalPrice: plan.originalPrice,
                    duration: plan.duration
                }
            }
        });
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm z-50 p-4 
    overflow-y-auto flex justify-center items-start">

            {/* POPUP CARD */}
            <div className="bg-white w-full max-w-4xl rounded-2xl shadow-2xl p-6 relative animate-fadeIn mt-10">

                {/* CLOSE BUTTON */}
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-600 text-2xl hover:text-black transition"
                >
                    ✕
                </button>

                {/* HEADER */}
                <h2 className="text-center text-2xl font-bold text-gray-900">
                    Choose your student plan
                </h2>
                <p className="text-center text-gray-600 text-sm mt-1 mb-8">
                    Select the Subscription tier that best fits your learning goals
                </p>

                {/* GRID OF PLANS */}
                <div className="grid md:grid-cols-3 gap-6">

                    {/* FREE PLAN */}
                    <div className="bg-white border rounded-xl p-5 shadow-md hover:shadow-lg transition flex flex-col items-center">
                        <h3 className="text-center text-md font-semibold font-sans uppercase tracking-wider text-gray-500">Without Subscription</h3>
                        <p className="text-center text-orange-500 font-bold mt-2 text-xl">Free</p>

                        <div className="mt-6 space-y-3 text-gray-700 text-sm w-full">
                            <p className="flex items-center gap-2">
                                <FaCheckCircle className="text-green-500" /> Two free sessions
                            </p>
                            <p className="flex items-center gap-2">
                                <FaCheckCircle className="text-green-500" /> Browse top experts
                            </p>
                            <p className="flex items-center gap-2">
                                <FaTimesCircle className="text-red-500" /> No Unlimited Bookings
                            </p>
                            <p className="flex items-center gap-2">
                                <FaTimesCircle className="text-red-500" /> No Payment Gateway Access
                            </p>
                        </div>

                        <button
                            onClick={onClose}
                            className="w-full mt-auto pt-8"
                        >
                            <div className="py-2.5 bg-orange-400 hover:bg-orange-500 text-white rounded-lg transition text-sm font-semibold text-center">
                                Start with Free Plan
                            </div>
                        </button>
                    </div>

                    {/* ONE MONTH PLAN */}
                    <div className="bg-white border-2 border-blue-100 rounded-xl p-5 shadow-md hover:shadow-lg transition flex flex-col items-center relative">
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-bold px-3 py-1 rounded-full">POPULAR</div>
                        <h3 className="text-center text-md font-semibold font-sans uppercase tracking-wider text-gray-500">One Month Plan</h3>

                        <p className="text-center text-blue-700 font-bold text-2xl mt-2">
                            ₹199 <span className="text-xs text-gray-400 font-normal">/ 1 month</span>
                        </p>

                        <div className="mt-6 space-y-3 text-gray-700 text-sm w-full">
                            <p className="flex items-center gap-2">
                                <FaStar className="text-yellow-500" /> Unlimited Bookings
                            </p>

                            <p className="flex items-center gap-2">
                                <FaCheckCircle className="text-green-500" /> Direct Expert Chat
                            </p>

                            <p className="flex items-center gap-2">
                                <PiMoneyDuotone className="text-gray-800 text-lg" />
                                Priority Booking
                            </p>

                            <p className="flex items-center gap-2">
                                <IoBarChartSharp className="text-green-600 text-lg" />
                                Standard Learning Materials
                            </p>
                        </div>

                        <button
                            onClick={() => handleSubscribe({
                                title: "One Month Subscription",
                                price: 199,
                                originalPrice: 499,
                                duration: "1 Month"
                            })}
                            className="w-full mt-auto pt-8"
                        >
                            <div className="py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition text-sm font-semibold text-center">
                                Subscribe Now
                            </div>
                        </button>
                    </div>

                    {/* SIX MONTHS PLAN */}
                    <div className="bg-white border-2 border-green-100 rounded-xl p-5 shadow-md hover:shadow-lg transition flex flex-col items-center">
                        <h3 className="text-center text-md font-semibold font-sans uppercase tracking-wider text-gray-500">Six Months Plan</h3>

                        <p className="text-center text-green-600 font-bold text-2xl mt-2">
                            ₹1199 <span className="text-xs text-gray-400 font-normal">/ 6 Months</span>
                        </p>

                        <div className="mt-6 space-y-3 text-gray-700 text-sm w-full">
                            <p className="flex items-center gap-2">
                                <FaStar className="text-yellow-500" /> Unlimited Bookings
                            </p>

                            <p className="flex items-center gap-2">
                                <FaCheckCircle className="text-green-500" /> All Premium Features
                            </p>

                            <p className="flex items-center gap-2">
                                <PiMoneyDuotone className="text-gray-800 text-lg" />
                                24/7 Priority Support
                            </p>

                            <p className="flex items-center gap-2 text-sm">
                                <FaCheckCircle className="text-green-500" /> Learning Roadmap
                            </p>
                        </div>

                        <button
                            onClick={() => handleSubscribe({
                                title: "Six Months Subscription",
                                price: 1199,
                                originalPrice: 2999,
                                duration: "6 Months"
                            })}
                            className="w-full mt-auto pt-8"
                        >
                            <div className="py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-lg transition text-sm font-semibold text-center">
                                Subscribe Now
                            </div>
                        </button>
                    </div>
                </div>

            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}} />
        </div>
    );
}
