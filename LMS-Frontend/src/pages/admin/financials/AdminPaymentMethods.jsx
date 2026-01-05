import React, { useState } from "react";
import { LuChevronDown } from "react-icons/lu";

export default function AdminPaymentMethods() {
    const [defaultMethod, setDefaultMethod] = useState("Razorpay");
    const [methods, setMethods] = useState([
        { name: "Stripe", logo: "https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg", enabled: false },
        { name: "Razorpay", logo: "https://upload.wikimedia.org/wikipedia/commons/8/89/Razorpay_logo.svg", enabled: true }
    ]);

    const toggleMethod = (name) => {
        setMethods(prev => prev.map(m =>
            m.name === name ? { ...m, enabled: !m.enabled } : m
        ));
    };

    return (
        <div className="animate-in fade-in duration-500 pb-10">
            <h2 className="text-[22px] font-bold text-gray-800 mb-8">Payment methods</h2>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                {/* Left Side - Default Payment Selection */}
                <div className="space-y-8">
                    <div className="bg-white rounded-[32px] border border-gray-100/60 p-10 shadow-sm space-y-8">
                        <div className="bg-[#f8f9fa] rounded-2xl px-6 py-4">
                            <h3 className="text-[15px] font-bold text-gray-700">Select Default payment method for checkout</h3>
                        </div>

                        <div className="space-y-4">
                            <label className="text-[14px] font-bold text-gray-800">Select method</label>
                            <div className="relative group">
                                <select
                                    className="w-full bg-[#f8f9fa] border-none rounded-2xl px-6 py-4 text-[15px] font-bold text-gray-700 outline-none appearance-none cursor-pointer focus:bg-gray-100 transition-all font-bold"
                                    value={defaultMethod}
                                    onChange={(e) => setDefaultMethod(e.target.value)}
                                >
                                    <option>Razorpay</option>
                                    <option>Stripe</option>
                                    <option>PayPal</option>
                                </select>
                                <LuChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={18} />
                            </div>
                        </div>

                        <button className="bg-[#1f4e3d] text-white px-10 py-4 rounded-2xl font-bold text-[15px] hover:bg-[#183d30] transition-all shadow-lg shadow-[#1f4e3d]/20 active:scale-[0.98]">
                            Save method
                        </button>
                    </div>

                    {/* Available Payment Methods Card */}
                    <div className="bg-white rounded-[32px] border border-gray-100/60 p-10 shadow-sm space-y-8">
                        <div className="bg-[#f8f9fa] rounded-2xl px-6 py-4">
                            <h3 className="text-[15px] font-bold text-gray-700">Available payment methods</h3>
                        </div>

                        <div className="space-y-4">
                            {methods.map((method) => (
                                <div key={method.name} className="bg-[#f8f9fa] rounded-2xl p-6 border border-gray-50/50 group hover:border-[#1f4e3d]/20 transition-all">
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="w-12 h-12 bg-white rounded-xl shadow-sm flex items-center justify-center p-2.5">
                                            <img src={method.logo} alt={method.name} className="w-full h-auto object-contain" />
                                        </div>
                                        <span className="font-extrabold text-[16px] text-gray-800">{method.name}</span>
                                    </div>

                                    <div className="flex items-center justify-between pt-2">
                                        <div className="flex items-center gap-3">
                                            <div
                                                className={`relative inline-flex items-center cursor-pointer group/toggle w-11 h-6 rounded-full transition-colors duration-300 ${method.enabled ? 'bg-[#1f4e3d]' : 'bg-gray-200'}`}
                                                onClick={() => toggleMethod(method.name)}
                                            >
                                                <div className={`absolute bg-white w-4 h-4 rounded-full transition-transform duration-300 shadow-sm ${method.enabled ? 'translate-x-6' : 'translate-x-1'}`}></div>
                                            </div>
                                            <span className={`text-[14px] font-bold transition-colors ${method.enabled ? 'text-emerald-600' : 'text-gray-400'}`}>
                                                {method.enabled ? 'Enabled' : 'Disabled'}
                                            </span>
                                        </div>

                                        <button className="flex items-center gap-2 text-[14px] font-bold text-gray-700 hover:text-[#1f4e3d] transition-colors group/edit">
                                            Edit
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400 group-hover/edit:text-[#1f4e3d] transition-colors">
                                                <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                                <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Side - Empty State / Detailed Edit View */}
                <div className="bg-white rounded-[32px] border border-gray-100/60 p-10 shadow-sm flex flex-col items-center justify-center text-center space-y-8 min-h-[500px]">
                    <div className="w-64 h-64 relative opacity-80">
                        <svg viewBox="0 0 200 200" className="w-full h-full">
                            <rect x="60" y="50" width="80" height="100" rx="8" fill="#f8f9fa" />
                            <circle cx="100" cy="100" r="30" stroke="#10b981" strokeWidth="2" fill="none" opacity="0.3" />
                            <path d="M96 100l3 3 5-5" stroke="#10b981" strokeWidth="2" fill="none" />
                            <rect x="75" y="70" width="50" height="6" rx="3" fill="#cbd5e0" opacity="0.5" />
                            <rect x="75" y="130" width="30" height="6" rx="3" fill="#cbd5e0" opacity="0.5" />
                            <path d="M140 120l3 3-3 3" stroke="#fbd38d" strokeWidth="2" fill="none" />
                            <circle cx="50" cy="110" r="4" stroke="#cbd5e1" strokeWidth="1.5" fill="none" />
                            <line x1="145" y1="135" x2="160" y2="150" stroke="#718096" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
                            <circle cx="115" cy="105" r="15" fill="#1f4e3d" opacity="0.1" />
                        </svg>
                    </div>
                    <div className="space-y-4">
                        <h3 className="text-[18px] font-extrabold text-gray-800">
                            Click on the " Edit " <span className="inline-block mx-1 text-emerald-600">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="inline-block">
                                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                                </svg>
                            </span> to add your payment method
                        </h3>
                    </div>
                </div>
            </div>
        </div>
    );
}
