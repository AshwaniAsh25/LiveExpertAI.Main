import React, { useState } from "react";
import { LuChevronDown, LuInfo } from "react-icons/lu";

export default function AdminLanguageTranslations() {
    const [selectedLanguage, setSelectedLanguage] = useState("");
    const [useQueue, setUseQueue] = useState(true);

    const languages = [
        "English",
        "Spanish",
        "French",
        "German",
        "Hindi",
        "Arabic"
    ];

    return (
        <div className="animate-in fade-in duration-500">
            <h2 className="text-[22px] font-bold text-gray-800 mb-8">Language Translations</h2>

            <div className="flex flex-col xl:flex-row gap-8">
                {/* Left Side - Translation Form */}
                <div className="flex-1 bg-white border border-gray-100/50 rounded-[32px] p-8">
                    <div className="space-y-8">
                        {/* Language Selection */}
                        <div className="space-y-3">
                            <label className="text-[15px] font-bold text-gray-700">Languages</label>
                            <div className="relative group max-w-2xl">
                                <select
                                    className="w-full bg-[#f8f9fa] border border-transparent rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none appearance-none cursor-pointer focus:border-gray-200 transition-all"
                                    value={selectedLanguage}
                                    onChange={(e) => setSelectedLanguage(e.target.value)}
                                >
                                    <option value="" disabled>Select language</option>
                                    {languages.map(lang => (
                                        <option key={lang} value={lang}>{lang}</option>
                                    ))}
                                </select>
                                <LuChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                            </div>
                        </div>

                        {/* Translation Method */}
                        <div className="space-y-4">
                            <h3 className="text-[15px] font-bold text-gray-700">Translation Method</h3>
                            <div className="flex items-center justify-between max-w-2xl">
                                <span className="text-[14px] font-medium text-gray-600 italic">Continue with queue job (Recommended)</span>
                                <div
                                    className={`w-12 h-6 rounded-full relative cursor-pointer transition-all duration-300 ${useQueue ? 'bg-[#1f4e3d]' : 'bg-gray-200'}`}
                                    onClick={() => setUseQueue(!useQueue)}
                                >
                                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${useQueue ? 'left-7' : 'left-1'}`}></div>
                                </div>
                            </div>
                        </div>

                        {/* Translate Button */}
                        <button className="bg-[#1f4e3d] text-white px-10 py-3.5 rounded-xl font-bold text-[15px] hover:bg-[#183d30] transition-all shadow-lg shadow-[#1f4e3d]/20 active:scale-[0.98] mt-4">
                            Translate
                        </button>
                    </div>
                </div>

                {/* Right Side - Notes */}
                <div className="w-full xl:w-[400px]">
                    <div className="bg-[#fffbeb] border border-amber-100 rounded-[24px] p-8 space-y-6">
                        <div className="flex items-start gap-3">
                            <div className="font-bold text-gray-800 text-[16px]">Note</div>
                        </div>

                        <div className="space-y-6 text-[#92400e]">
                            <div className="space-y-2">
                                <h4 className="font-extrabold text-[14px]">Translation (Background Mode)</h4>
                                <p className="text-[13px] leading-relaxed opacity-80">
                                    Your translation is being processed in the background. You can continue using the site, navigate to other pages, or work on something else. when the progress reaches 100%, your translation is complete.
                                </p>
                            </div>

                            <div className="space-y-3">
                                <h4 className="font-extrabold text-[14px]">Why this is recommended</h4>
                                <ul className="text-[13px] space-y-2 list-disc ml-4 opacity-80">
                                    <li>It doesn't interrupt your workflow.</li>
                                    <li>Works well with larger files and slower translations.</li>
                                </ul>
                            </div>

                            <p className="text-[13px] italic leading-relaxed opacity-70">
                                Need a language that isn't showing? <span className="font-bold">Site Management → Global Settings → General Settings</span> and enable it under <span className="font-bold">Multi-language selection</span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
