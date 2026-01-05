import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { HiArrowLeft } from "react-icons/hi";
import { FaCheckCircle, FaTimesCircle, FaStar } from "react-icons/fa";
import { PiMoneyDuotone } from "react-icons/pi";
import { IoBarChartSharp } from "react-icons/io5";
import { api } from "../../utils/api";

export default function Subscription() {
    const navigate = useNavigate();
    const [freeSessionsUsed, setFreeSessionsUsed] = useState(0);

    useEffect(() => {
        // In real app, fetch this from backend
        // For now using mock
        setFreeSessionsUsed(0);
    }, []);

    const handleFreePlan = () => {
        if (freeSessionsUsed < 2) {
            alert(`You have ${2 - freeSessionsUsed} free sessions left. Redirecting to book a session...`);
            navigate("/book-session/1");
        } else {
            alert("Your free session limit is ended. Please subscribe to a plan to continue.");
        }
    };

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
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center py-16 px-6">
            <div className="max-w-4xl w-full text-center mb-12">
                <button
                    onClick={() => navigate("/student/dashboard")}
                    className="absolute top-8 left-8 p-3 bg-white rounded-full shadow hover:bg-gray-100 transition-colors"
                >
                    <HiArrowLeft className="w-6 h-6 text-gray-700" />
                </button>
                <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Choose your student plan</h1>
                <p className="text-lg text-gray-600">Select the Subscription tier that best fits your learning goals</p>
            </div>

            {/* GRID OF PLANS - Matching Tutor UI */}
            <div className="grid md:grid-cols-3 gap-6 max-w-6xl w-full">

                {/* FREE PLAN */}
                <div className="bg-white border rounded-xl p-5 shadow-md hover:shadow-lg transition flex flex-col items-center">
                    <h3 className="text-center text-md font-semibold">Without Subscription</h3>
                    <p className="text-center text-orange-500 font-bold mt-1">Free</p>

                    <div className="mt-4 space-y-2 text-gray-700 text-sm w-full">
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
                        onClick={handleFreePlan}
                        className="w-full mt-auto pt-6">
                        <div className="py-2 bg-orange-400 hover:bg-orange-500 text-white rounded-lg transition text-sm text-center">
                            Start with Free Plan
                        </div>
                    </button>
                </div>

                {/* ONE MONTH PLAN */}
                <div className="bg-white border rounded-xl p-5 shadow-md hover:shadow-lg transition flex flex-col items-center border-blue-200">
                    <h3 className="text-center text-md font-semibold">One Month Plan</h3>

                    <p className="text-center text-blue-700 font-bold text-lg mt-1">
                        ₹199 <span className="text-xs text-gray-500">/ 1 month</span>
                    </p>

                    <div className="mt-7 space-y-2 text-gray-700 text-sm w-full">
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
                        className="w-full mt-auto pt-7">
                        <div className="py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition text-sm text-center">
                            Subscribe Now
                        </div>
                    </button>
                </div>

                {/* SIX MONTHS PLAN */}
                <div className="bg-white border rounded-xl p-5 shadow-md hover:shadow-lg transition flex flex-col items-center border-green-200">
                    <h3 className="text-center text-md font-semibold">Six Months Plan</h3>

                    <p className="text-center text-green-600 font-bold text-lg mt-1">
                        ₹1199 <span className="text-xs text-gray-500">/ 6 Months</span>
                    </p>

                    <div className="mt-4 space-y-2 text-gray-700 text-sm w-full">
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
                            Detailed Learning Roadmap
                        </p>
                    </div>

                    <button
                        onClick={() => handleSubscribe({
                            title: "Six Months Subscription",
                            price: 1199,
                            originalPrice: 2999,
                            duration: "6 Months"
                        })}
                        className="w-full mt-auto pt-5">
                        <div className="py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg transition text-sm text-center">
                            Subscribe Now
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );
}
