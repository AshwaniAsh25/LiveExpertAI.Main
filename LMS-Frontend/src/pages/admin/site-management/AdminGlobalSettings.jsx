import React, { useState, useEffect } from "react";
import { LuChevronDown, LuPlus, LuTrash2, LuChevronRight, LuInfo, LuFileText, LuX } from "react-icons/lu";

const initialSettings = {
    aiWriter: {
        profile: { enabled: false, prompt: "Write a paragraph about the following topic: {topic}" },
        resume: {
            education: { enabled: false, prompt: "Write a paragraph about the following topic: {topic}" },
            experience: { enabled: false, prompt: "Write a paragraph about the following topic: {topic}" },
            certificates: { enabled: false, prompt: "Write a paragraph about the following topic: {topic}" }
        },
        sessions: {
            main: { enabled: false, prompt: "Write a paragraph about the following topic: {topic}" },
            slot: { enabled: false, prompt: "Write a paragraph about the following topic: {topic}" },
            reschedule: { enabled: false, prompt: "Write a paragraph about the following topic: {topic}" }
        }
    },
    api: {
        googleMap: {
            placesEnabled: true,
            apiKey: "AlzaSyCy7ohqNOHDwtXzl8fWT61Q",
            countryRestriction: "",
            searchCitiesOnly: true,
            preciseLocation: true
        },
        googleCalendar: { clientId: "290286505351-t6vnsndv5ssqb5bc4", clientSecret: "GOCSPX-N4a5hU5Yg3w0bSGnd2Nv" },
        openAi: { key: "" },
        socialLogin: {
            enabled: true,
            googleWeb: { clientId: "584631990901-qppis5f02j7ha28khb", clientSecret: "GOCSPX-eNzp4qydjkoa0UqotE6hFU" },
            googleAndroid: { clientId: "" },
            googleIos: { clientId: "" }
        },
        meeting: {
            service: "Google Meet",
            zoom: { accountId: "", clientId: "", clientSecret: "" },
            googleMeet: { clientId: "290286505351-mvp2b1crocb6e826", clientSecret: "GOCSPX-qRYnnZbXj4q9kEWIYyNM3" }
        }
    },
    mobileApp: {
        colors: [
            { label: "App background color", value: "rgb(243,243,251)", color: "#f3f3fb" },
            { label: "App primary color", value: "rgb(40,92,81)", color: "#285c51" },
            { label: "App secondary color", value: "rgb(88,88,88)", color: "#585858" },
            { label: "Card background color", value: "rgb(255,255,255)", color: "#ffffff" }
        ]
    },
    broadcasting: {
        driver: "Reverb",
        pusher: { appId: "", key: "", secret: "", cluster: "" },
        reverb: { appId: "581886", key: "gg1vjs77dn4jfz0lyevc", secret: "3ranjeu4fwqz5fnfcpmr", host: "localhost", port: "8080", scheme: "http" }
    },
    dispute: {
        reasons: ["Add dispute reason 1", "Add dispute reason 2", "Add dispute reason 3", "Add dispute reason 4", "Add dispute reason 5", "Add dispute reason 6", "Add dispute reason 7"],
        messages: {
            dispute: "Hi Admin, I'd like to file a dispute reg",
            winner: "After careful review of your dispute (",
            loser: "After careful review of your dispute (",
            pending: "Your dispute request has not been a",
            close: "This dispute has not been closed ye"
        }
    },
    email: {
        general: {
            senderName: "LiveExpert.ai",
            senderEmail: "Support@liveexpert.ai",
            signature: "Happy learning! <br /> <br /> Best regards, <br /> The LiveExpert.ai Team",
            copyright: "© 2025 LiveExpert.ai. All rights reserved."
        },
        smtp: { host: "smtp.office365.com", port: "587", password: "kpvkmswdjkyprtfc", encryption: "TLS", fromEmail: "support@liveexpert.ai", fromName: "Live Expert Support" }
    },
    frontPage: {
        general: {
            headerStyles: ["Header Style 1", "Header Style 2", "Header Style 3"],
            footerStyles: ["Footer Style 1", "Footer Style 2", "Footer Style 3"]
        },
        mainFooter: {
            paragraph: "LiveExpert.ai is the top online tutoring platform",
            contact: "+91 8143073515",
            email: "Support@liveexpert.ai",
            address: "KSR Colony Ameenpur Hyderabad",
            buttonText: "Join us for free",
            registerUrl: "register",
            quickLinksHeading: "Our company",
            tutorsByCountryHeading: "Tutors near you",
            servicesHeading: "Our services",
            oneOnOneSessionsHeading: "One-on-One sessions",
            groupSessionsHeading: "Group sessions",
            appSectionHeading: "Get mobile apps soon",
            appSectionDescription: "Take education on the go. Get our mobile app for Android and iOS.",
            androidAppLink: "#",
            iosAppLink: "#",
            tutorLinkHeading: "Are you a Tutor?",
            joinText: "Join LiveExpert.ai",
            joinLink: "register"
        },
        footerV3: {
            backgroundImage: null,
            heading: "Join our esteemed community & start learning today!",
            paragraph: "Join our community to either share your knowledge or learn something new.",
            primaryButtonText: "Get Started Now",
            primaryButtonUrl: "login",
            secondaryButtonText: "Learn About LiveExpert.ai",
            secondaryButtonUrl: "about-us"
        },
        blog: {
            title: "Blog",
            preHeading: "Blogs",
            heading: "Expert Insights & Tips for Lifelong Learning",
            description: "Access valuable insights, expert advice, and tips for lifelong learning.",
            searchButtonText: "Search",
            searchPlaceholder: "Search by keyword",
            allBlogsHeading: "All Blogs",
            perPage: "9"
        },
        seo: {
            pages: ["SEO setting for page 1", "SEO setting for page 2", "SEO setting for page 3"]
        }
    },
    gdpr: { enabled: true, title: "We use cookies on this site to enhar", description: "For a complete overview of all cooki" },
    general: {
        defaultLanguage: "English",
        multiLanguage: true,
        languages: ["English"],
        multiCurrency: true,
        currency: "Indian rupee (₹)",
        currencyPosition: "Left",
        multiCurrencies: [1, 2, 3, 4],
        rtl: false,
        siteName: "LiveExpert.ai",
        siteEmail: "support@liveexpert.ai",
        dateFormat: "December 26, 2025 (F j, Y)",
        addressFormat: "City, Country",
        perPage: "10",
        thousandSeparator: ","
    },
    lernen: {
        general: {
            paymentMode: "Free",
            allowRegister: "Yes",
            allowRoleSwitching: "Yes",
            identityVerification: "For both students and tutors",
            profilePhoneMandatory: "Yes",
            profileKeywordsMandatory: "Yes",
            profileVideoMandatory: "Yes",
            timeFormat: "12 hours",
            signupPhoneMandatory: "Yes",
            tutorDisplayName: "Tutor",
            studentDisplayName: "Student",
            bookingReservedTime: "30",
            markBookingCompletedDays: "3",
            startOfWeek: "Monday",
            defaultBookingCalendarView: "Daily",
            withdrawAmountLimit: "100",
            restrictTutorAccountCreation: "No"
        },
        helpToFindTutors: {
            enable: true,
            title: "Tips to find the best Tutor",
            description: "Choosing the right tutor online requires careful consideration. Here are tips to help you make an informed decision.",
            bullets: [
                "Check tutor qualification",
                "Check tutor experience",
                "Check tutor reviews"
            ]
        }
    },
    maintenance: {
        enabled: false,
        title: "Scheduled Maintenance in Progress",
        description: "Our website is temporarily offline for maintenance. Please check back later.",
        email: "checkbacklater@yourdomain.com"
    },
    platformFee: {
        title: "Platform fee",
        amount: "20%"
    },
    socialSettings: {
        platforms: ["Facebook", "X/Twitter", "LinkedIn"]
    },
    scriptAndStyle: {
        headerScripts: "",
        footerScripts: "",
        customStyles: ""
    },
    sidebarMenu: {
        tutor: {
            dashboard: "Dashboard",
            profileSettings: "Profile settings",
            manageBookings: "Manage bookings",
            inbox: "Inbox",
            payouts: "Payouts",
            invoices: "Invoices",
            disputes: "Disputes"
        },
        student: {
            dashboard: "Dashboard",
            profileSettings: "Profile settings",
            myCourses: "My Courses",
            inbox: "Inbox",
            purchases: "Purchases"
        }
    },
    colorSettings: {
        primaryTheme: "rgb(105,111,199)",
        bodyBackground: "rgb(250,248,243)",
        footerBackground: "rgb(167,170,225)",
        footerText: "rgb(255,255,255)",
        authBackground: "rgb(251,249,243)",
        lightText: "rgb(88,88,88)",
        bodyText: "rgb(88,88,88)",
        headingText: "rgb(0,0,0)",
        buttonTextWhite: "rgb(255,255,255)",
        buttonTextBlack: "rgb(0,0,0)",
        buttonBackground: "rgb(105,111,199)"
    }
};

export default function AdminGlobalSettings() {
    const [activeCategory, setActiveCategory] = useState("AI writer settings");
    const [activeTab, setActiveTab] = useState("Profile Settings");
    const [showSocialDropdown, setShowSocialDropdown] = useState(false);

    const categories = [
        "AI writer settings", "Api settings", "Mobile App settings",
        "Broadcasting setting", "Dispute settings", "Email settings",
        "Front page settings", "GDPR settings", "General settings",
        "Lernen settings", "Maintenance", "Platform fee",
        "Social settings", "Script & style settings",
        "Sidebar menu settings", "Color settings"
    ];

    const [settings, setSettings] = useState(initialSettings);

    const handleChange = (path, value) => {
        setSettings(prev => {
            const newSettings = JSON.parse(JSON.stringify(prev));
            const keys = path.split('.');
            let current = newSettings;
            for (let i = 0; i < keys.length - 1; i++) {
                current = current[keys[i]];
            }
            current[keys[keys.length - 1]] = value;
            return newSettings;
        });
    };

    const handleToggle = (path) => {
        setSettings(prev => {
            const newSettings = JSON.parse(JSON.stringify(prev));
            const keys = path.split('.');
            let current = newSettings;
            for (let i = 0; i < keys.length - 1; i++) {
                current = current[keys[i]];
            }
            current[keys[keys.length - 1]] = !current[keys[keys.length - 1]];
            return newSettings;
        });
    };

    const handleListAdd = (path, value) => {
        setSettings(prev => {
            const newSettings = JSON.parse(JSON.stringify(prev));
            const keys = path.split('.');
            let current = newSettings;
            for (let i = 0; i < keys.length - 1; i++) {
                current = current[keys[i]];
            }
            current[keys[keys.length - 1]].push(value);
            return newSettings;
        });
    };

    const handleListRemove = (path, index) => {
        setSettings(prev => {
            const newSettings = JSON.parse(JSON.stringify(prev));
            const keys = path.split('.');
            let current = newSettings;
            for (let i = 0; i < keys.length - 1; i++) {
                current = current[keys[i]];
            }
            current[keys[keys.length - 1]].splice(index, 1);
            return newSettings;
        });
    };

    const handleSave = () => {
        console.log("Saving settings:", settings);
        alert("Settings saved successfully!");
    };

    useEffect(() => {
        // Backend integration placeholder
        // TODO: Replace with actual API call
        // axios.get('/api/settings').then(res => {
        //     if (res.data) {
        //         // Ensure deep merge if partial data is returned
        //         setSettings(prev => ({ ...prev, ...res.data }));
        //     }
        // });
        console.log("Settings component mounted. Using initialSettings for now.");
    }, []);

    const renderLernenSettingsContent = () => {
        switch (activeTab) {
            case "General":
                return (
                    <div className="p-10 space-y-12 bg-white">
                        {/* Above footer content */}
                        <div className="flex justify-center pb-8 border-b border-gray-100">
                            <span className="text-[14px] text-gray-500 font-medium bg-gray-50 px-4 py-1.5 rounded-full">Above footer content</span>
                        </div>

                        {/* Payment mode */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Set payment mode for Lernen</span>
                            <div className="flex-1 max-w-md space-y-2">
                                <div className="relative group bg-[#f3f4f6]/60 rounded-2xl">
                                    <select
                                        className="w-full bg-transparent px-6 py-4 text-[14px] text-gray-600 outline-none appearance-none cursor-pointer"
                                        value={settings.lernen.general.paymentMode}
                                        onChange={(e) => handleChange('lernen.general.paymentMode', e.target.value)}
                                    >
                                        <option value="Free">Free</option>
                                        <option value="Paid">Paid</option>
                                    </select>
                                    <LuChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                                </div>
                                <p className="text-[12px] text-gray-400 leading-relaxed">
                                    Setting <strong className="font-semibold text-gray-600">Free</strong> will disable all payment methods, if subscriptions addon is enabled then it will be disabled & add all prices won't be shown on site.
                                </p>
                            </div>
                        </div>

                        {/* Allow register */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-2">Allow register</span>
                            <div className="flex-1 max-w-md space-y-3">
                                {["Yes", "No"].map((option) => (
                                    <label key={option} className="flex items-center gap-3 cursor-pointer group">
                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${settings.lernen.general.allowRegister === option ? "border-[#2e524a]" : "border-gray-300 group-hover:border-gray-400"}`}>
                                            {settings.lernen.general.allowRegister === option && <div className="w-2.5 h-2.5 rounded-full bg-[#2e524a]"></div>}
                                        </div>
                                        <input
                                            type="radio"
                                            className="hidden"
                                            checked={settings.lernen.general.allowRegister === option}
                                            onChange={() => handleChange('lernen.general.allowRegister', option)}
                                        />
                                        <span className="text-[14px] text-gray-600">{option}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Allow role switching */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-2">Allow role switching</span>
                            <div className="flex-1 max-w-md space-y-3">
                                {["Yes", "No"].map((option) => (
                                    <label key={option} className="flex items-center gap-3 cursor-pointer group">
                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${settings.lernen.general.allowRoleSwitching === option ? "border-[#2e524a]" : "border-gray-300 group-hover:border-gray-400"}`}>
                                            {settings.lernen.general.allowRoleSwitching === option && <div className="w-2.5 h-2.5 rounded-full bg-[#2e524a]"></div>}
                                        </div>
                                        <input
                                            type="radio"
                                            className="hidden"
                                            checked={settings.lernen.general.allowRoleSwitching === option}
                                            onChange={() => handleChange('lernen.general.allowRoleSwitching', option)}
                                        />
                                        <span className="text-[14px] text-gray-600">{option}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Identity verification for role */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-2">Identity verification for role</span>
                            <div className="flex-1 max-w-md space-y-3">
                                {["For tutor only", "For both students and tutors"].map((option) => (
                                    <label key={option} className="flex items-center gap-3 cursor-pointer group">
                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${settings.lernen.general.identityVerification === option ? "border-[#2e524a]" : "border-gray-300 group-hover:border-gray-400"}`}>
                                            {settings.lernen.general.identityVerification === option && <div className="w-2.5 h-2.5 rounded-full bg-[#2e524a]"></div>}
                                        </div>
                                        <input
                                            type="radio"
                                            className="hidden"
                                            checked={settings.lernen.general.identityVerification === option}
                                            onChange={() => handleChange('lernen.general.identityVerification', option)}
                                        />
                                        <span className="text-[14px] text-gray-600">{option}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Profile phone number mandatory */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-2">Profile phone number mendotry</span>
                            <div className="flex-1 max-w-md space-y-3">
                                {["Yes", "No"].map((option) => (
                                    <label key={option} className="flex items-center gap-3 cursor-pointer group">
                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${settings.lernen.general.profilePhoneMandatory === option ? "border-[#2e524a]" : "border-gray-300 group-hover:border-gray-400"}`}>
                                            {settings.lernen.general.profilePhoneMandatory === option && <div className="w-2.5 h-2.5 rounded-full bg-[#2e524a]"></div>}
                                        </div>
                                        <input
                                            type="radio"
                                            className="hidden"
                                            checked={settings.lernen.general.profilePhoneMandatory === option}
                                            onChange={() => handleChange('lernen.general.profilePhoneMandatory', option)}
                                        />
                                        <span className="text-[14px] text-gray-600">{option}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Profile keywords mandatory */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-2">Profile keywords mendotry</span>
                            <div className="flex-1 max-w-md space-y-3">
                                {["Yes", "No"].map((option) => (
                                    <label key={option} className="flex items-center gap-3 cursor-pointer group">
                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${settings.lernen.general.profileKeywordsMandatory === option ? "border-[#2e524a]" : "border-gray-300 group-hover:border-gray-400"}`}>
                                            {settings.lernen.general.profileKeywordsMandatory === option && <div className="w-2.5 h-2.5 rounded-full bg-[#2e524a]"></div>}
                                        </div>
                                        <input
                                            type="radio"
                                            className="hidden"
                                            checked={settings.lernen.general.profileKeywordsMandatory === option}
                                            onChange={() => handleChange('lernen.general.profileKeywordsMandatory', option)}
                                        />
                                        <span className="text-[14px] text-gray-600">{option}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Profile video mandatory */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-2">Profile video mendotry</span>
                            <div className="flex-1 max-w-md space-y-3">
                                {["Yes", "No"].map((option) => (
                                    <label key={option} className="flex items-center gap-3 cursor-pointer group">
                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${settings.lernen.general.profileVideoMandatory === option ? "border-[#2e524a]" : "border-gray-300 group-hover:border-gray-400"}`}>
                                            {settings.lernen.general.profileVideoMandatory === option && <div className="w-2.5 h-2.5 rounded-full bg-[#2e524a]"></div>}
                                        </div>
                                        <input
                                            type="radio"
                                            className="hidden"
                                            checked={settings.lernen.general.profileVideoMandatory === option}
                                            onChange={() => handleChange('lernen.general.profileVideoMandatory', option)}
                                        />
                                        <span className="text-[14px] text-gray-600">{option}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Time format */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-2">Time format</span>
                            <div className="flex-1 max-w-md space-y-3">
                                {["12 hours", "24 hours"].map((option) => (
                                    <label key={option} className="flex items-center gap-3 cursor-pointer group">
                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${settings.lernen.general.timeFormat === option ? "border-[#2e524a]" : "border-gray-300 group-hover:border-gray-400"}`}>
                                            {settings.lernen.general.timeFormat === option && <div className="w-2.5 h-2.5 rounded-full bg-[#2e524a]"></div>}
                                        </div>
                                        <input
                                            type="radio"
                                            className="hidden"
                                            checked={settings.lernen.general.timeFormat === option}
                                            onChange={() => handleChange('lernen.general.timeFormat', option)}
                                        />
                                        <span className="text-[14px] text-gray-600">{option}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Phone number mandatory on signup page */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-2">Phone number mendotry on signup page</span>
                            <div className="flex-1 max-w-md space-y-3">
                                {["Yes", "No"].map((option) => (
                                    <label key={option} className="flex items-center gap-3 cursor-pointer group">
                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${settings.lernen.general.signupPhoneMandatory === option ? "border-[#2e524a]" : "border-gray-300 group-hover:border-gray-400"}`}>
                                            {settings.lernen.general.signupPhoneMandatory === option && <div className="w-2.5 h-2.5 rounded-full bg-[#2e524a]"></div>}
                                        </div>
                                        <input
                                            type="radio"
                                            className="hidden"
                                            checked={settings.lernen.general.signupPhoneMandatory === option}
                                            onChange={() => handleChange('lernen.general.signupPhoneMandatory', option)}
                                        />
                                        <span className="text-[14px] text-gray-600">{option}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Tutor display name */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Tutor display name</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.lernen.general.tutorDisplayName}
                                    onChange={(e) => handleChange('lernen.general.tutorDisplayName', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Student display name */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Student display name</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.lernen.general.studentDisplayName}
                                    onChange={(e) => handleChange('lernen.general.studentDisplayName', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Booking reserved time */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Booking reserved time</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.lernen.general.bookingReservedTime}
                                    onChange={(e) => handleChange('lernen.general.bookingReservedTime', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Mark booking completed days */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Mark booking completed days</span>
                            <div className="flex-1 max-w-md space-y-2">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.lernen.general.markBookingCompletedDays}
                                    onChange={(e) => handleChange('lernen.general.markBookingCompletedDays', e.target.value)}
                                />
                                <p className="text-[12px] text-gray-400">Add no of days after which booking will be marked as completed automatically</p>
                            </div>
                        </div>

                        {/* Start of week */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-2">Start of week</span>
                            <div className="flex-1 max-w-md space-y-3">
                                {["Sunday", "Monday"].map((option) => (
                                    <label key={option} className="flex items-center gap-3 cursor-pointer group">
                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${settings.lernen.general.startOfWeek === option ? "border-[#2e524a]" : "border-gray-300 group-hover:border-gray-400"}`}>
                                            {settings.lernen.general.startOfWeek === option && <div className="w-2.5 h-2.5 rounded-full bg-[#2e524a]"></div>}
                                        </div>
                                        <input
                                            type="radio"
                                            className="hidden"
                                            checked={settings.lernen.general.startOfWeek === option}
                                            onChange={() => handleChange('lernen.general.startOfWeek', option)}
                                        />
                                        <span className="text-[14px] text-gray-600">{option}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Default booking calendar view */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Default booking calendar view</span>
                            <div className="flex-1 max-w-md">
                                <div className="relative group bg-[#f3f4f6]/60 rounded-2xl">
                                    <select
                                        className="w-full bg-transparent px-6 py-4 text-[14px] text-gray-600 outline-none appearance-none cursor-pointer"
                                        value={settings.lernen.general.defaultBookingCalendarView}
                                        onChange={(e) => handleChange('lernen.general.defaultBookingCalendarView', e.target.value)}
                                    >
                                        <option value="Daily">Daily</option>
                                        <option value="Weekly">Weekly</option>
                                        <option value="Monthly">Monthly</option>
                                    </select>
                                    <LuChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                                </div>
                            </div>
                        </div>

                        {/* Withdraw amount limit */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Withdraw amount limit</span>
                            <div className="flex-1 max-w-md space-y-2">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.lernen.general.withdrawAmountLimit}
                                    onChange={(e) => handleChange('lernen.general.withdrawAmountLimit', e.target.value)}
                                />
                                <p className="text-[12px] text-gray-400">Minimum withdrawal amount for tutor</p>
                            </div>
                        </div>

                        {/* Restricting tutor account creation */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-2">Restricting tutor account creation</span>
                            <div className="flex-1 max-w-md space-y-3">
                                {["Yes", "No"].map((option) => (
                                    <label key={option} className="flex items-center gap-3 cursor-pointer group">
                                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${settings.lernen.general.restrictTutorAccountCreation === option ? "border-[#2e524a]" : "border-gray-300 group-hover:border-gray-400"}`}>
                                            {settings.lernen.general.restrictTutorAccountCreation === option && <div className="w-2.5 h-2.5 rounded-full bg-[#2e524a]"></div>}
                                        </div>
                                        <input
                                            type="radio"
                                            className="hidden"
                                            checked={settings.lernen.general.restrictTutorAccountCreation === option}
                                            onChange={() => handleChange('lernen.general.restrictTutorAccountCreation', option)}
                                        />
                                        <span className="text-[14px] text-gray-600">{option}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                    </div>
                );
            case "Help to find tutors":
                return (
                    <div className="p-10 space-y-12 bg-white">
                        <div className="flex justify-center pb-8 border-b border-gray-100">
                            <span className="text-[14px] text-gray-500 font-medium bg-gray-50 px-4 py-1.5 rounded-full">Above footer content</span>
                        </div>

                        {/* Enable help On/Off */}
                        <div className="flex items-center justify-between">
                            <span className="text-[15px] font-medium text-gray-700">Enable help On/Off</span>
                            <div className="flex flex-col items-end gap-2">
                                <div
                                    onClick={() => handleToggle('lernen.helpToFindTutors.enable')}
                                    className={`w-11 h-5 rounded-full relative cursor-pointer transition-all duration-300 ${settings.lernen.helpToFindTutors.enable ? "bg-[#2e524a]" : "bg-gray-200"}`}
                                >
                                    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${settings.lernen.helpToFindTutors.enable ? "left-6.5" : "left-0.5"}`}></div>
                                </div>
                            </div>
                        </div>

                        {/* Help section title */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700">Help section title</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.lernen.helpToFindTutors.title}
                                    onChange={(e) => handleChange('lernen.helpToFindTutors.title', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Help section description */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Help section description</span>
                            <div className="flex-1 max-w-md">
                                <textarea
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none min-h-[120px]"
                                    value={settings.lernen.helpToFindTutors.description}
                                    onChange={(e) => handleChange('lernen.helpToFindTutors.description', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Help section bullets */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Help section bullets</span>
                            <div className="flex-1 max-w-md space-y-4">
                                {settings.lernen.helpToFindTutors.bullets.map((bullet, index) => (
                                    <div key={index} className="flex items-center gap-2 bg-[#f3f4f6]/60 rounded-xl px-4 py-2">
                                        <input
                                            type="text"
                                            className="bg-transparent text-[14px] text-gray-600 outline-none flex-1"
                                            value={bullet}
                                            onChange={(e) => {
                                                const newBullets = [...settings.lernen.helpToFindTutors.bullets];
                                                newBullets[index] = e.target.value;
                                                handleChange('lernen.helpToFindTutors.bullets', newBullets);
                                            }}
                                        />
                                        <button onClick={() => handleListRemove('lernen.helpToFindTutors.bullets', index)}>
                                            <LuTrash2 className="text-gray-400 hover:text-red-500 transition-colors" />
                                        </button>
                                        <LuChevronRight className="text-gray-400" />
                                    </div>
                                ))}
                                <button
                                    onClick={() => handleListAdd('lernen.helpToFindTutors.bullets', `New bullet point`)}
                                    className="flex items-center gap-2 px-6 py-2.5 border border-[#2e524a] text-[#2e524a] rounded-xl text-[14px] font-medium hover:bg-[#2e524a]/5 transition-all w-fit"
                                >
                                    <LuPlus className="text-lg" />
                                    <span>Add more</span>
                                </button>
                            </div>
                        </div>

                        {/* Help section media */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700">Help section media</span>
                            <div className="flex items-center gap-4">
                                <button className="w-14 h-14 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center text-gray-400 hover:border-[#2e524a] hover:text-[#2e524a] transition-all">
                                    <LuPlus className="text-2xl" />
                                </button>
                                <button className="w-14 h-14 bg-[#0ea5e9] text-white rounded-xl flex items-center justify-center hover:bg-[#0284c7] transition-all shadow-sm">
                                    <LuFileText className="text-2xl" />
                                </button>
                            </div>
                        </div>
                    </div>
                );
            default:
                return (
                    <div className="p-10 h-full flex flex-col items-center justify-center text-center">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-4 font-bold text-2xl">?</div>
                        <h4 className="text-gray-800 font-bold mb-1">{activeTab}</h4>
                        <p className="text-gray-400 text-sm">Content for this tab is coming soon.</p>
                    </div>
                );
        }
    };


    const handleReset = (section) => {
        // Implementation for resetting specific sections would go here
        // For now logging
        console.log("Resetting section:", section);
    };

    const renderAiWriterContent = () => {
        switch (activeTab) {
            case "Profile Settings":
                return (
                    <div className="p-10 space-y-10">
                        <div className="flex items-center justify-between">
                            <span className="text-[15px] font-medium text-gray-700">Enable on profile settings</span>
                            <div className="flex flex-col items-end gap-2">
                                <div
                                    onClick={() => handleToggle('aiWriter.profile.enabled')}
                                    className={`w-11 h-5 rounded-full relative cursor-pointer transition-all duration-300 ${settings.aiWriter.profile.enabled ? "bg-[#2e524a]" : "bg-gray-200"}`}
                                >
                                    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${settings.aiWriter.profile.enabled ? "left-6.5" : "left-0.5"}`}></div>
                                </div>
                                <span className="text-[12px] text-gray-400">Enable AI writer on profile settings</span>
                            </div>
                        </div>
                        <div className="flex flex-col gap-4">
                            <label className="text-[15px] font-medium text-gray-700">Profile prompt</label>
                            <div className="bg-[#f3f4f6]/60 rounded-[24px] p-6 lg:ml-10">
                                <textarea
                                    className="w-full bg-transparent border-none outline-none resize-none text-[15px] text-gray-600 min-h-[150px] leading-relaxed"
                                    value={settings.aiWriter.profile.prompt}
                                    onChange={(e) => handleChange('aiWriter.profile.prompt', e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                );
            case "Resume Settings":
                return (
                    <div className="p-10 space-y-12">
                        {/* Education */}
                        <div className="space-y-8">
                            <div className="flex items-center justify-between">
                                <span className="text-[15px] font-medium text-gray-700">Enable on add/edit education</span>
                                <div className="flex flex-col items-end gap-2">
                                    <div
                                        onClick={() => handleToggle('aiWriter.resume.education.enabled')}
                                        className={`w-11 h-5 rounded-full relative cursor-pointer transition-all duration-300 ${settings.aiWriter.resume.education.enabled ? "bg-[#2e524a]" : "bg-gray-200"}`}
                                    >
                                        <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${settings.aiWriter.resume.education.enabled ? "left-6.5" : "left-0.5"}`}></div>
                                    </div>
                                    <span className="text-[12px] text-gray-400">Enable AI writer on add/edit education</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-4">
                                <label className="text-[15px] font-medium text-gray-700">Education prompt</label>
                                <div className="bg-[#f3f4f6]/60 rounded-[24px] p-6 lg:ml-10">
                                    <textarea
                                        className="w-full bg-transparent border-none outline-none resize-none text-[15px] text-gray-600 min-h-[120px] leading-relaxed"
                                        value={settings.aiWriter.resume.education.prompt}
                                        onChange={(e) => handleChange('aiWriter.resume.education.prompt', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Experience */}
                        <div className="space-y-8 pt-10 border-t border-gray-100">
                            <div className="flex items-center justify-between">
                                <span className="text-[15px] font-medium text-gray-700">Enable on add/edit experience</span>
                                <div className="flex flex-col items-end gap-2">
                                    <div
                                        onClick={() => handleToggle('aiWriter.resume.experience.enabled')}
                                        className={`w-11 h-5 rounded-full relative cursor-pointer transition-all duration-300 ${settings.aiWriter.resume.experience.enabled ? "bg-[#2e524a]" : "bg-gray-200"}`}
                                    >
                                        <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${settings.aiWriter.resume.experience.enabled ? "left-6.5" : "left-0.5"}`}></div>
                                    </div>
                                    <span className="text-[12px] text-gray-400">Enable AI writer on add/edit experience</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-4">
                                <label className="text-[15px] font-medium text-gray-700">Experience prompt</label>
                                <div className="bg-[#f3f4f6]/60 rounded-[24px] p-6 lg:ml-10">
                                    <textarea
                                        className="w-full bg-transparent border-none outline-none resize-none text-[15px] text-gray-600 min-h-[120px] leading-relaxed"
                                        value={settings.aiWriter.resume.experience.prompt}
                                        onChange={(e) => handleChange('aiWriter.resume.experience.prompt', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Certificates */}
                        <div className="space-y-8 pt-10 border-t border-gray-100">
                            <div className="flex items-center justify-between">
                                <span className="text-[15px] font-medium text-gray-700">Enable on add/edit certificates & awards</span>
                                <div className="flex flex-col items-end gap-2">
                                    <div
                                        onClick={() => handleToggle('aiWriter.resume.certificates.enabled')}
                                        className={`w-11 h-5 rounded-full relative cursor-pointer transition-all duration-300 ${settings.aiWriter.resume.certificates.enabled ? "bg-[#2e524a]" : "bg-gray-200"}`}
                                    >
                                        <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${settings.aiWriter.resume.certificates.enabled ? "left-6.5" : "left-0.5"}`}></div>
                                    </div>
                                    <span className="text-[12px] text-gray-400 text-right max-w-[200px]">Enable AI writer on add/edit certificates & awards</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-4">
                                <label className="text-[15px] font-medium text-gray-700">Certificates & awards prompt</label>
                                <div className="bg-[#f3f4f6]/60 rounded-[24px] p-6 lg:ml-10">
                                    <textarea
                                        className="w-full bg-transparent border-none outline-none resize-none text-[15px] text-gray-600 min-h-[120px] leading-relaxed"
                                        value={settings.aiWriter.resume.certificates.prompt}
                                        onChange={(e) => handleChange('aiWriter.resume.certificates.prompt', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case "Sessions Settings":
                return (
                    <div className="p-10 space-y-12">
                        {/* Sessions */}
                        <div className="space-y-8">
                            <div className="flex items-center justify-between">
                                <span className="text-[15px] font-medium text-gray-700">Enable on sessions</span>
                                <div className="flex flex-col items-end gap-2">
                                    <div
                                        onClick={() => handleToggle('aiWriter.sessions.main.enabled')}
                                        className={`w-11 h-5 rounded-full relative cursor-pointer transition-all duration-300 ${settings.aiWriter.sessions.main.enabled ? "bg-[#2e524a]" : "bg-gray-200"}`}
                                    >
                                        <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${settings.aiWriter.sessions.main.enabled ? "left-6.5" : "left-0.5"}`}></div>
                                    </div>
                                    <span className="text-[12px] text-gray-400">Enable AI writer on sessions</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-4">
                                <label className="text-[15px] font-medium text-gray-700">Sessions prompt</label>
                                <div className="bg-[#f3f4f6]/60 rounded-[24px] p-6 lg:ml-10">
                                    <textarea
                                        className="w-full bg-transparent border-none outline-none resize-none text-[15px] text-gray-600 min-h-[120px] leading-relaxed"
                                        value={settings.aiWriter.sessions.main.prompt}
                                        onChange={(e) => handleChange('aiWriter.sessions.main.prompt', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Session Slot */}
                        <div className="space-y-8 pt-10 border-t border-gray-100">
                            <div className="flex items-center justify-between">
                                <span className="text-[15px] font-medium text-gray-700">Enable on add/edit session slot</span>
                                <div className="flex flex-col items-end gap-2">
                                    <div
                                        onClick={() => handleToggle('aiWriter.sessions.slot.enabled')}
                                        className={`w-11 h-5 rounded-full relative cursor-pointer transition-all duration-300 ${settings.aiWriter.sessions.slot.enabled ? "bg-[#2e524a]" : "bg-gray-200"}`}
                                    >
                                        <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${settings.aiWriter.sessions.slot.enabled ? "left-6.5" : "left-0.5"}`}></div>
                                    </div>
                                    <span className="text-[12px] text-gray-400">Enable AI writer on add/edit session slot</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-4">
                                <label className="text-[15px] font-medium text-gray-700">Slot prompt</label>
                                <div className="bg-[#f3f4f6]/60 rounded-[24px] p-6 lg:ml-10">
                                    <textarea
                                        className="w-full bg-transparent border-none outline-none resize-none text-[15px] text-gray-600 min-h-[120px] leading-relaxed"
                                        value={settings.aiWriter.sessions.slot.prompt}
                                        onChange={(e) => handleChange('aiWriter.sessions.slot.prompt', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Reschedule Sessions */}
                        <div className="space-y-8 pt-10 border-t border-gray-100">
                            <div className="flex items-center justify-between">
                                <span className="text-[15px] font-medium text-gray-700">Enable on reschedule sessions</span>
                                <div className="flex flex-col items-end gap-2">
                                    <div
                                        onClick={() => handleToggle('aiWriter.sessions.reschedule.enabled')}
                                        className={`w-11 h-5 rounded-full relative cursor-pointer transition-all duration-300 ${settings.aiWriter.sessions.reschedule.enabled ? "bg-[#2e524a]" : "bg-gray-200"}`}
                                    >
                                        <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${settings.aiWriter.sessions.reschedule.enabled ? "left-6.5" : "left-0.5"}`}></div>
                                    </div>
                                    <span className="text-[12px] text-gray-400">Enable AI writer on reschedule sessions</span>
                                </div>
                            </div>
                            <div className="flex flex-col gap-4">
                                <label className="text-[15px] font-medium text-gray-700">Reschedule sessions prompt</label>
                                <div className="bg-[#f3f4f6]/60 rounded-[24px] p-6 lg:ml-10">
                                    <textarea
                                        className="w-full bg-transparent border-none outline-none resize-none text-[15px] text-gray-600 min-h-[120px] leading-relaxed"
                                        value={settings.aiWriter.sessions.reschedule.prompt}
                                        onChange={(e) => handleChange('aiWriter.sessions.reschedule.prompt', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    const renderApiSettingsContent = () => {
        switch (activeTab) {
            case "Google map":
                return (
                    <div className="p-10 space-y-10">
                        <div className="flex items-center justify-between">
                            <span className="text-[15px] font-medium text-gray-700">Enable google places</span>
                            <div className="flex items-center gap-3">
                                <div
                                    onClick={() => handleToggle('api.googleMap.placesEnabled')}
                                    className={`w-11 h-5 rounded-full relative cursor-pointer transition-all duration-300 ${settings.api.googleMap.placesEnabled ? "bg-[#2e524a]" : "bg-gray-200"}`}
                                >
                                    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${settings.api.googleMap.placesEnabled ? "left-6.5" : "left-0.5"}`}></div>
                                </div>
                                <span className="text-[14px] font-medium text-gray-700">Enable</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <label className="text-[15px] font-medium text-gray-700">Google places api key</label>
                            <div className="lg:ml-10 space-y-2">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] outline-none"
                                    value={settings.api.googleMap.apiKey}
                                    onChange={(e) => handleChange('api.googleMap.apiKey', e.target.value)}
                                />
                                <p className="text-[12px] text-gray-400">Enter google map key here. It will be used for google maps. Get Api key From <span className="text-blue-500 cursor-pointer font-medium hover:underline">Get API KEY</span></p>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <label className="text-[15px] font-medium text-gray-700">Country wise restriction</label>
                            <div className="lg:ml-10 space-y-2">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] outline-none"
                                    value={settings.api.googleMap.countryRestriction}
                                    onChange={(e) => handleChange('api.googleMap.countryRestriction', e.target.value)}
                                    placeholder="e.g. us, uk, in"
                                />
                                <p className="text-[12px] text-gray-400">When a country is selected, only the areas related to that specific country will be available for search.</p>
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="text-[15px] font-medium text-gray-700">Search only cities</span>
                            <div className="flex flex-col items-end gap-2">
                                <div className="flex items-center gap-3">
                                    <div
                                        onClick={() => handleToggle('api.googleMap.searchCitiesOnly')}
                                        className={`w-11 h-5 rounded-full relative cursor-pointer transition-all duration-300 ${settings.api.googleMap.searchCitiesOnly ? "bg-[#2e524a]" : "bg-gray-200"}`}
                                    >
                                        <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${settings.api.googleMap.searchCitiesOnly ? "left-6.5" : "left-0.5"}`}></div>
                                    </div>
                                    <span className="text-[14px] font-medium text-gray-700">Enable</span>
                                </div>
                                <span className="text-[12px] text-gray-400 max-w-[300px] text-right">If you enable this, only cities related to the one you search for will be included in the response.</span>
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <span className="text-[15px] font-medium text-gray-700">Precise location search</span>
                            <div className="flex flex-col items-end gap-2">
                                <div className="flex items-center gap-3">
                                    <div
                                        onClick={() => handleToggle('api.googleMap.preciseLocation')}
                                        className={`w-11 h-5 rounded-full relative cursor-pointer transition-all duration-300 ${settings.api.googleMap.preciseLocation ? "bg-[#2e524a]" : "bg-gray-200"}`}
                                    >
                                        <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${settings.api.googleMap.preciseLocation ? "left-6.5" : "left-0.5"}`}></div>
                                    </div>
                                    <span className="text-[14px] font-medium text-gray-700">Enable</span>
                                </div>
                                <span className="text-[12px] text-gray-400 max-w-[300px] text-right">If you enable this, to perform exact match searches based on country, state, and city</span>
                            </div>
                        </div>
                    </div>
                );
            case "Google calendar":
                return (
                    <div className="p-10 space-y-12">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-gray-100 last:border-0 last:pb-0">
                            <span className="text-[15px] font-medium text-gray-700">Client ID</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] outline-none"
                                    value={settings.api.googleCalendar.clientId}
                                    onChange={(e) => handleChange('api.googleCalendar.clientId', e.target.value)}
                                />
                            </div>
                        </div>
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                            <span className="text-[15px] font-medium text-gray-700">Client Secret</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] outline-none"
                                    value={settings.api.googleCalendar.clientSecret}
                                    onChange={(e) => handleChange('api.googleCalendar.clientSecret', e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                );
            case "OpenAI":
                return (
                    <div className="p-10 space-y-12">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                            <span className="text-[15px] font-medium text-gray-700">OpenAI key</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] outline-none"
                                    placeholder="Enter OpenAI key"
                                    value={settings.api.openAi.key}
                                    onChange={(e) => handleChange('api.openAi.key', e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                );
            case "Social login settings":
                return (
                    <div className="p-10 space-y-12">
                        <div className="flex items-center justify-between bg-white">
                            <span className="text-[15px] font-medium text-gray-700">Enable social login</span>
                            <div className="flex flex-col items-end gap-2">
                                <div
                                    onClick={() => handleToggle('api.socialLogin.enabled')}
                                    className={`w-11 h-5 rounded-full relative cursor-pointer transition-all duration-300 ${settings.api.socialLogin.enabled ? "bg-[#2e524a]" : "bg-gray-200"}`}
                                >
                                    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${settings.api.socialLogin.enabled ? "left-6.5" : "left-0.5"}`}></div>
                                </div>
                                <span className="text-[12px] text-gray-400">Enable or disable social login for the website</span>
                            </div>
                        </div>

                        {/* Google Credentials Web */}
                        <div className="space-y-8 pt-10 border-t border-gray-100">
                            <h4 className="text-[15px] font-bold text-gray-800">Google credentials for web app</h4>
                            <div className="space-y-8">
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                    <span className="text-[15px] font-medium text-gray-700">Google client id</span>
                                    <div className="flex-1 max-w-md">
                                        <input
                                            type="text"
                                            className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] outline-none"
                                            value={settings.api.socialLogin.googleWeb.clientId}
                                            onChange={(e) => handleChange('api.socialLogin.googleWeb.clientId', e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                    <span className="text-[15px] font-medium text-gray-700">Google client secret</span>
                                    <div className="flex-1 max-w-md">
                                        <input
                                            type="text"
                                            className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] outline-none"
                                            value={settings.api.socialLogin.googleWeb.clientSecret}
                                            onChange={(e) => handleChange('api.socialLogin.googleWeb.clientSecret', e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Google Credentials Android */}
                        <div className="space-y-8 pt-10 border-t border-gray-100">
                            <h4 className="text-[15px] font-bold text-gray-800">Google credentials for android app</h4>
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <span className="text-[15px] font-medium text-gray-700">Google client id</span>
                                <div className="flex-1 max-w-md">
                                    <input
                                        type="text"
                                        className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] outline-none"
                                        placeholder="Enter Google client id"
                                        value={settings.api.socialLogin.googleAndroid.clientId}
                                        onChange={(e) => handleChange('api.socialLogin.googleAndroid.clientId', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Google Credentials iOS */}
                        <div className="space-y-8 pt-10 border-t border-gray-100">
                            <h4 className="text-[15px] font-bold text-gray-800">Google credentials for ios app</h4>
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                <span className="text-[15px] font-medium text-gray-700">Google client id</span>
                                <div className="flex-1 max-w-md">
                                    <input
                                        type="text"
                                        className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] outline-none"
                                        placeholder="Enter Google client id"
                                        value={settings.api.socialLogin.googleIos.clientId}
                                        onChange={(e) => handleChange('api.socialLogin.googleIos.clientId', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case "Meeting Settings":
                return (
                    <div className="p-10 space-y-12">
                        <div className="flex justify-between">
                            <span className="text-[15px] font-medium text-gray-700">Choose Meeting Service</span>
                            <div className="flex flex-col items-end gap-4">
                                <div className="flex flex-col gap-3">
                                    {["Zoom", "Google Meet"].map((service) => (
                                        <div key={service} className="flex items-center gap-3 cursor-pointer group" onClick={() => handleChange('api.meeting.service', service)}>
                                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${settings.api.meeting.service === service ? "border-[#2e524a]" : "border-gray-300"}`}>
                                                {settings.api.meeting.service === service && <div className="w-2.5 h-2.5 bg-[#2e524a] rounded-full"></div>}
                                            </div>
                                            <span className={`text-[15px] font-medium transition-all ${settings.api.meeting.service === service ? "text-gray-900" : "text-gray-500"}`}>{service}</span>
                                        </div>
                                    ))}
                                </div>
                                <p className="text-[12px] text-gray-400 text-right max-w-[280px]">Select your desired meeting service & add credentials below accordingly</p>
                            </div>
                        </div>

                        {/* Zoom Keys */}
                        {settings.api.meeting.service === "Zoom" && (
                            <div className="space-y-6 pt-10 border-t border-gray-100">
                                <div className="space-y-1">
                                    <h4 className="text-[15px] font-bold text-gray-800">Add Zoom Keys</h4>
                                    <p className="text-[12px] text-gray-400">Add Zoom Keys according to following fields</p>
                                </div>

                                <div className="space-y-8 pt-4">
                                    {[
                                        { label: "Zoom Account Id", placeholder: "Join the Meeting", hint: "Add Zoom Account Id", key: "accountId" },
                                        { label: "Zoom Client Id", placeholder: "Add Zoom Client Id", hint: "Add Zoom Client Id", key: "clientId" },
                                        { label: "Zoom Client Secret", placeholder: "Add Zoom Client Secret", hint: "Add Zoom Client Secret", key: "clientSecret" }
                                    ].map((item, i) => (
                                        <div key={i} className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-gray-100 last:border-0 last:pb-0">
                                            <span className="text-[15px] font-medium text-gray-700">{item.label}</span>
                                            <div className="flex flex-col items-end gap-2 flex-1 max-w-md">
                                                <input
                                                    type="text"
                                                    placeholder={item.placeholder}
                                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] outline-none"
                                                    value={settings.api.meeting.zoom[item.key]}
                                                    onChange={(e) => handleChange(`api.meeting.zoom.${item.key}`, e.target.value)}
                                                />
                                                <span className="text-[12px] text-gray-400">{item.hint}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Google Meet Keys */}
                        {settings.api.meeting.service === "Google Meet" && (
                            <div className="space-y-6 pt-10 border-t border-gray-100">
                                <div className="space-y-1">
                                    <h4 className="text-[15px] font-bold text-gray-800">Add Google Meet Keys</h4>
                                    <p className="text-[12px] text-gray-400">Add Google Meet Keys according to following fields</p>
                                </div>

                                <div className="space-y-8 pt-4">
                                    {[
                                        { label: "Google Meet Client Id", placeholder: "Add Client Id", hint: "Add Google Meet Client Id", key: "clientId" },
                                        { label: "Google Meet Client Secret", placeholder: "Add Client Secret", hint: "Add Google Meet Client Secret", key: "clientSecret" }
                                    ].map((item, i) => (
                                        <div key={i} className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-gray-100 last:border-0 last:pb-0">
                                            <span className="text-[15px] font-medium text-gray-700">{item.label}</span>
                                            <div className="flex flex-col items-end gap-2 flex-1 max-w-md">
                                                <input
                                                    type="text"
                                                    placeholder={item.placeholder}
                                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] outline-none"
                                                    value={settings.api.meeting.googleMeet[item.key]}
                                                    onChange={(e) => handleChange(`api.meeting.googleMeet.${item.key}`, e.target.value)}
                                                />
                                                <span className="text-[12px] text-gray-400">{item.hint}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                    </div>
                );
            default:
                return null;
        }
    };

    const renderEmailSettingsContent = () => {
        switch (activeTab) {
            case "General":
                return (
                    <div className="p-10 space-y-12">
                        {/* Email Logo */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                            <span className="text-[15px] font-medium text-gray-700">Email logo</span>
                            <div className="flex flex-col items-end gap-3 flex-1 max-w-md">
                                <div className="flex items-center gap-4">
                                    <div className="w-16 h-16 border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center text-gray-300 hover:border-[#2e524a] hover:text-[#2e524a] transition-all cursor-pointer">
                                        <LuPlus size={24} />
                                    </div>
                                    <div className="w-16 h-16 bg-white border border-gray-100 rounded-lg shadow-sm flex items-center justify-center p-2">
                                        <span className="text-[#5c4ce3] font-black text-2xl">L€</span>
                                    </div>
                                </div>
                                <span className="text-[12px] text-gray-400 text-right">You can upload jpg, png file formate only, make sure your file size should not exceed 5mb</span>
                            </div>
                        </div>

                        {/* Email Sender Name */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Email sender name</span>
                            <div className="flex-1 max-w-md space-y-3">
                                <div className="relative">
                                    <input
                                        type="text"
                                        className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                        value={settings.email.general.senderName}
                                        onChange={(e) => handleChange('email.general.senderName', e.target.value)}
                                    />
                                    <LuInfo className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                                </div>
                                <p className="text-[12px] text-gray-400 leading-relaxed">Add email sender name here like: Shawn Biyeam. Default your site name will be used.</p>
                            </div>
                        </div>

                        {/* Email Sender Email */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Email sender email</span>
                            <div className="flex-1 max-w-md space-y-3">
                                <div className="relative">
                                    <input
                                        type="text"
                                        className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                        value={settings.email.general.senderEmail}
                                        onChange={(e) => handleChange('email.general.senderEmail', e.target.value)}
                                    />
                                    <LuInfo className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                                </div>
                                <p className="text-[12px] text-gray-400 leading-relaxed">Add email sender email here like: johndoe@example.com. Default your site email will be used.</p>
                            </div>
                        </div>

                        {/* Email Sender Signature */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Email sender signature</span>
                            <div className="flex-1 max-w-md space-y-3">
                                <div className="bg-[#f3f4f6]/60 rounded-[20px] p-6 min-h-[160px]">
                                    <textarea
                                        className="w-full bg-transparent border-none outline-none resize-none text-[15px] text-gray-500 min-h-[110px] leading-relaxed"
                                        value={settings.email.general.signature}
                                        onChange={(e) => handleChange('email.general.signature', e.target.value)}
                                    />
                                </div>
                                <p className="text-[12px] text-gray-400 leading-relaxed">Add email sender signature here like team LiveExpertai.</p>
                            </div>
                        </div>

                        {/* Footer Copyright Text */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Footer copyright text</span>
                            <div className="flex-1 max-w-md space-y-3">
                                <div className="relative">
                                    <input
                                        type="text"
                                        className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                        value={settings.email.general.footerCopyright}
                                        onChange={(e) => handleChange('email.general.footerCopyright', e.target.value)}
                                    />
                                    <LuInfo className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-300" size={18} />
                                </div>
                                <p className="text-[12px] text-gray-400 leading-relaxed">Add copyright text for the emails in footer</p>
                            </div>
                        </div>
                    </div>
                );
            case "SMTP settings":
                return (
                    <div className="p-10 space-y-12">
                        {/* SMTP Host */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">SMTP host</span>
                            <div className="flex-1 max-w-md space-y-3">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.email.smtp.host}
                                    onChange={(e) => handleChange('email.smtp.host', e.target.value)}
                                />
                                <p className="text-[12px] text-gray-400">Enter SMTP host</p>
                            </div>
                        </div>

                        {/* SMTP Port */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">SMTP port</span>
                            <div className="flex-1 max-w-md space-y-3">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.email.smtp.port}
                                    onChange={(e) => handleChange('email.smtp.port', e.target.value)}
                                />
                                <p className="text-[12px] text-gray-400">Enter SMTP port</p>
                            </div>
                        </div>

                        {/* SMTP Password */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">SMTP password</span>
                            <div className="flex-1 max-w-md space-y-3">
                                <input
                                    type="password"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.email.smtp.password}
                                    onChange={(e) => handleChange('email.smtp.password', e.target.value)}
                                />
                                <p className="text-[12px] text-gray-400">Enter SMTP password</p>
                            </div>
                        </div>

                        {/* SMTP Encryption */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">SMTP encryption</span>
                            <div className="flex-1 max-w-md space-y-3">
                                <div className="relative group bg-[#f3f4f6]/60 rounded-2xl">
                                    <select
                                        className="w-full bg-transparent px-6 py-4 text-[14px] text-gray-600 outline-none appearance-none"
                                        value={settings.email.smtp.encryption}
                                        onChange={(e) => handleChange('email.smtp.encryption', e.target.value)}
                                    >
                                        <option value="TLS">TLS</option>
                                        <option value="SSL">SSL</option>
                                        <option value="No encryption">No encryption</option>
                                    </select>
                                    <LuChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                                </div>
                                <p className="text-[12px] text-gray-400">Select SMTP encryption</p>
                            </div>
                        </div>

                        {/* SMTP From Email */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">SMTP from email</span>
                            <div className="flex-1 max-w-md space-y-3">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.email.smtp.fromEmail}
                                    onChange={(e) => handleChange('email.smtp.fromEmail', e.target.value)}
                                />
                                <p className="text-[12px] text-gray-400">Enter SMTP from email</p>
                            </div>
                        </div>

                        {/* SMTP From Name */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">SMTP from name</span>
                            <div className="flex-1 max-w-md space-y-3">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.email.smtp.fromName}
                                    onChange={(e) => handleChange('email.smtp.fromName', e.target.value)}
                                />
                                <p className="text-[12px] text-gray-400">Enter SMTP from name</p>
                            </div>
                        </div>
                    </div>
                );
            default:
                return null;
        }
    };

    const renderFrontPageContent = () => {
        switch (activeTab) {
            case "General":
                return (
                    <div className="p-10 space-y-12">
                        {/* Header Style For Page */}
                        <div className="flex justify-between">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Header Style For Page</span>
                            <div className="flex flex-col items-end gap-3 flex-1 max-w-md">
                                <div className="w-full space-y-4">
                                    {settings.frontPage.general.headerStyles.map((style, index) => (
                                        <div key={index} className="flex items-center justify-between bg-white rounded-xl px-6 py-3 border border-gray-100 hover:border-gray-200 transition-all group cursor-pointer shadow-[0_2px_10px_-4px_rgba(0,0,0,0.03)]">
                                            <input
                                                type="text"
                                                className="bg-transparent text-[14px] text-gray-600 outline-none flex-1"
                                                value={style}
                                                onChange={(e) => handleChange(`frontPage.general.headerStyles.${index}`, e.target.value)}
                                            />
                                            <div className="flex items-center gap-3">
                                                <div
                                                    onClick={() => handleListRemove('frontPage.general.headerStyles', index)}
                                                    className="p-1.5 hover:bg-red-50 rounded-lg text-gray-400 hover:text-red-500 transition-all"
                                                >
                                                    <LuTrash2 size={16} />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <button
                                    onClick={() => handleListAdd('frontPage.general.headerStyles', 'New Header Style')}
                                    className="flex items-center gap-2 px-6 py-2.5 border border-[#2e524a] text-[#2e524a] rounded-xl text-[14px] font-bold hover:bg-[#2e524a]/5 transition-all mt-2"
                                >
                                    <LuPlus size={18} />
                                    <span>Add more</span>
                                </button>
                            </div>
                        </div>

                        {/* Footer Style For Page */}
                        <div className="flex justify-between pt-12 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Footer Style For Page</span>
                            <div className="flex flex-col items-end gap-3 flex-1 max-w-md">
                                <div className="w-full space-y-4">
                                    {settings.frontPage.general.footerStyles.map((style, index) => (
                                        <div key={index} className="flex items-center justify-between bg-white rounded-xl px-6 py-3 border border-gray-100 hover:border-gray-200 transition-all group cursor-pointer shadow-[0_2px_10px_-4px_rgba(0,0,0,0.03)]">
                                            <input
                                                type="text"
                                                className="bg-transparent text-[14px] text-gray-600 outline-none flex-1"
                                                value={style}
                                                onChange={(e) => handleChange(`frontPage.general.footerStyles.${index}`, e.target.value)}
                                            />
                                            <div className="flex items-center gap-3">
                                                <div
                                                    onClick={() => handleListRemove('frontPage.general.footerStyles', index)}
                                                    className="p-1.5 hover:bg-red-50 rounded-lg text-gray-400 hover:text-red-500 transition-all"
                                                >
                                                    <LuTrash2 size={16} />
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <button
                                    onClick={() => handleListAdd('frontPage.general.footerStyles', 'New Footer Style')}
                                    className="flex items-center gap-2 px-6 py-2.5 border border-[#2e524a] text-[#2e524a] rounded-xl text-[14px] font-bold hover:bg-[#2e524a]/5 transition-all mt-2"
                                >
                                    <LuPlus size={18} />
                                    <span>Add more</span>
                                </button>
                            </div>
                        </div>
                    </div>
                );
            case "Main footer settings":
                return (
                    <div className="p-10 space-y-12">
                        {/* Footer Paragraph */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Footer paragraph</span>
                            <div className="flex-1 max-w-md">
                                <div className="bg-[#f3f4f6]/60 rounded-[20px] p-6">
                                    <textarea
                                        className="w-full bg-transparent border-none outline-none resize-none text-[15px] text-gray-600 min-h-[80px] leading-relaxed"
                                        value={settings.frontPage.mainFooter.paragraph}
                                        onChange={(e) => handleChange('frontPage.mainFooter.paragraph', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Footer Contact */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Footer Contact</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.mainFooter.contact}
                                    onChange={(e) => handleChange('frontPage.mainFooter.contact', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Footer Email */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Footer Email</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.mainFooter.email}
                                    onChange={(e) => handleChange('frontPage.mainFooter.email', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Footer Address */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Footer Address</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.mainFooter.address}
                                    onChange={(e) => handleChange('frontPage.mainFooter.address', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Footer Button Text */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Footer button text</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.mainFooter.buttonText}
                                    onChange={(e) => handleChange('frontPage.mainFooter.buttonText', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Footer Register URL */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Footer register url</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.mainFooter.registerUrl}
                                    onChange={(e) => handleChange('frontPage.mainFooter.registerUrl', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Quick Links Heading */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Quick links heading</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.mainFooter.quickLinksHeading}
                                    onChange={(e) => handleChange('frontPage.mainFooter.quickLinksHeading', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Tutors by country heading */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Tutors by country heading</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.mainFooter.tutorsByCountryHeading}
                                    onChange={(e) => handleChange('frontPage.mainFooter.tutorsByCountryHeading', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Our services heading */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Our services heading</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.mainFooter.servicesHeading}
                                    onChange={(e) => handleChange('frontPage.mainFooter.servicesHeading', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* One-on-One sessions heading */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">One-on-One sessions heading</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.mainFooter.oneOnOneSessionsHeading}
                                    onChange={(e) => handleChange('frontPage.mainFooter.oneOnOneSessionsHeading', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Group sessions heading */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Group sessions heading</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.mainFooter.groupSessionsHeading}
                                    onChange={(e) => handleChange('frontPage.mainFooter.groupSessionsHeading', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* App section heading */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">App section heading</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.mainFooter.appSectionHeading}
                                    onChange={(e) => handleChange('frontPage.mainFooter.appSectionHeading', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* App section description */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">App section heading</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.mainFooter.appSectionDescription}
                                    onChange={(e) => handleChange('frontPage.mainFooter.appSectionDescription', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Android app link */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Android app link</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.mainFooter.androidAppLink}
                                    onChange={(e) => handleChange('frontPage.mainFooter.androidAppLink', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* iOS app link */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">iOS app link</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.mainFooter.iosAppLink}
                                    onChange={(e) => handleChange('frontPage.mainFooter.iosAppLink', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Tutor link heading */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Tutor link heading</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.mainFooter.tutorLinkHeading}
                                    onChange={(e) => handleChange('frontPage.mainFooter.tutorLinkHeading', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Join LiveExpert.ai text */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Join LiveExpert.ai text</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.mainFooter.joinText}
                                    onChange={(e) => handleChange('frontPage.mainFooter.joinText', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Join LiveExpert.ai link */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Join LiveExpert.ai link</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.mainFooter.joinLink}
                                    onChange={(e) => handleChange('frontPage.mainFooter.joinLink', e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                );
            case "Footer settings v3":
                return (
                    <div className="p-10 space-y-12">
                        {/* Footer background image */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                            <span className="text-[15px] font-medium text-gray-700">Footer background image</span>
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center text-gray-300 hover:border-[#2e524a] hover:text-[#2e524a] transition-all cursor-pointer">
                                    <LuPlus size={24} />
                                </div>
                                <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center text-[12px] text-gray-500 font-medium">
                                    920x72
                                </div>
                            </div>
                        </div>

                        {/* Footer Heading */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Footer heading</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.footerV3.heading}
                                    onChange={(e) => handleChange('frontPage.footerV3.heading', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Footer Paragraph */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Footer paragraph</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.footerV3.paragraph}
                                    onChange={(e) => handleChange('frontPage.footerV3.paragraph', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Primary button text */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Primary button text</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.footerV3.primaryButtonText}
                                    onChange={(e) => handleChange('frontPage.footerV3.primaryButtonText', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Primary button url */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Primary button url</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.footerV3.primaryButtonUrl}
                                    onChange={(e) => handleChange('frontPage.footerV3.primaryButtonUrl', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Secondary button text */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Secondary button text</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.footerV3.secondaryButtonText}
                                    onChange={(e) => handleChange('frontPage.footerV3.secondaryButtonText', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Secondary button url */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Secondary button url</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.footerV3.secondaryButtonUrl}
                                    onChange={(e) => handleChange('frontPage.footerV3.secondaryButtonUrl', e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                );

            case "Blog settings":
                return (
                    <div className="p-10 space-y-12">
                        {/* Blog title */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Blog title</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.blog.title}
                                    onChange={(e) => handleChange('frontPage.blog.title', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Pre heading */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Pre heading</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.blog.preHeading}
                                    onChange={(e) => handleChange('frontPage.blog.preHeading', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Heading */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Heading</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.blog.heading}
                                    onChange={(e) => handleChange('frontPage.blog.heading', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Description */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Description</span>
                            <div className="flex-1 max-w-md">
                                <div className="bg-[#f3f4f6]/60 rounded-[20px] p-6">
                                    <textarea
                                        className="w-full bg-transparent border-none outline-none resize-none text-[15px] text-gray-500 min-h-[80px] leading-relaxed"
                                        value={settings.frontPage.blog.description}
                                        onChange={(e) => handleChange('frontPage.blog.description', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Search button text */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Search button text</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.blog.searchButtonText}
                                    onChange={(e) => handleChange('frontPage.blog.searchButtonText', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Search placeholder */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Search placeholder</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.blog.searchPlaceholder}
                                    onChange={(e) => handleChange('frontPage.blog.searchPlaceholder', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* All blogs heading */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">All blogs heading</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.blog.allBlogsHeading}
                                    onChange={(e) => handleChange('frontPage.blog.allBlogsHeading', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Per page */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Per page</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.frontPage.blog.perPage}
                                    onChange={(e) => handleChange('frontPage.blog.perPage', e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                );
            case "SEO settings":
                return (
                    <div className="p-10 space-y-12">
                        {/* SEO settings for pages */}
                        <div className="flex justify-between">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">SEO settings for pages</span>
                            <div className="flex flex-col items-end gap-3 flex-1 max-w-md">
                                <div className="w-full space-y-4">
                                    {settings.frontPage.seo.pages.map((page, index) => (
                                        <div key={index} className="flex items-center justify-between bg-white rounded-xl px-6 py-3 border border-gray-100 hover:border-gray-200 transition-all group cursor-pointer shadow-[0_2px_10px_-4px_rgba(0,0,0,0.03)]">
                                            <span className="text-[14px] text-gray-600 font-medium">{page}</span>
                                            <div className="flex items-center gap-3">
                                                <div
                                                    onClick={() => handleListRemove('frontPage.seo.pages', index)}
                                                    className="p-1.5 hover:bg-red-50 rounded-lg text-gray-400 hover:text-red-500 transition-all"
                                                >
                                                    <LuTrash2 size={16} />
                                                </div>
                                                <LuChevronRight size={18} className="text-gray-400" />
                                            </div>
                                        </div>
                                    ))}
                                    <button
                                        onClick={() => handleListAdd('frontPage.seo.pages', `SEO setting for page ${settings.frontPage.seo.pages.length + 1}`)}
                                        className="flex items-center gap-2 px-6 py-2.5 border border-[#2e524a] text-[#2e524a] rounded-xl text-[14px] font-bold hover:bg-[#2e524a]/5 transition-all mt-4 self-start"
                                    >
                                        <LuPlus size={18} />
                                        <span>Add more</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            default:
                return (
                    <div className="p-10 h-full flex flex-col items-center justify-center text-center">
                        <h4 className="text-gray-800 font-bold mb-1">{activeTab}</h4>
                        <p className="text-gray-400 text-sm">Content for this tab is coming soon.</p>
                    </div>
                );
        }
    };

    const renderGdprContent = () => {
        return (
            <div className="p-10 space-y-12 bg-white">
                {/* GDPR Toggle */}
                <div className="flex items-center justify-between">
                    <span className="text-[15px] font-medium text-gray-700">GDPR</span>
                    <div className="flex flex-col items-end gap-2">
                        <div
                            onClick={() => handleToggle('gdpr.enabled')}
                            className={`w-11 h-5 rounded-full relative cursor-pointer transition-all duration-300 ${settings.gdpr.enabled ? "bg-[#2e524a]" : "bg-gray-200"}`}
                        >
                            <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${settings.gdpr.enabled ? "left-6.5" : "left-0.5"}`}></div>
                        </div>
                        <span className="text-[12px] text-gray-400">Enable GDPR for the website</span>
                    </div>
                </div>

                {/* GDPR Logo */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-10 border-t border-gray-100">
                    <span className="text-[15px] font-medium text-gray-700">GDPR logo</span>
                    <div className="flex flex-col items-end gap-3 flex-1 max-w-md">
                        <div className="flex items-center gap-4">
                            <div className="w-11 h-11 border border-dashed border-gray-200 rounded-lg flex items-center justify-center text-gray-300 hover:border-[#2e524a] hover:text-[#2e524a] transition-all cursor-pointer">
                                <LuPlus size={20} />
                            </div>
                            <div className="w-11 h-11 bg-white border border-gray-100 rounded-lg shadow-sm flex items-center justify-center p-2 opacity-20">
                                <span className="text-gray-400 font-black text-lg">L€</span>
                            </div>
                        </div>
                        <span className="text-[12px] text-gray-400">Add GDPR logo</span>
                    </div>
                </div>

                {/* GDPR Title */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                    <span className="text-[15px] font-medium text-gray-700 mt-4">GDPR title</span>
                    <div className="flex-1 max-w-md space-y-2">
                        <input
                            type="text"
                            className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                            value={settings.gdpr.title}
                            onChange={(e) => handleChange('gdpr.title', e.target.value)}
                        />
                        <p className="text-[12px] text-gray-400">Enter GDPR title</p>
                    </div>
                </div>

                {/* GDPR Description */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                    <span className="text-[15px] font-medium text-gray-700 mt-4">GDPR description</span>
                    <div className="flex-1 max-w-md space-y-2">
                        <textarea
                            className="w-full bg-[#f3f4f6]/60 rounded-[20px] px-6 py-4 text-[14px] text-gray-600 outline-none min-h-[100px] resize-none"
                            value={settings.gdpr.description}
                            onChange={(e) => handleChange('gdpr.description', e.target.value)}
                        />
                        <p className="text-[12px] text-gray-400">Enter GDPR description</p>
                    </div>
                </div>
            </div>
        );
    };

    const renderGeneralSettingsContent = () => {
        switch (activeTab) {
            case "General":
                return (
                    <div className="p-10 space-y-10 bg-white">
                        {/* Default language */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-gray-100 last:border-0 last:pb-0">
                            <span className="text-[15px] font-medium text-gray-700">Default language</span>
                            <div className="flex-1 max-w-md">
                                <div className="relative group bg-[#f3f4f6]/60 rounded-2xl">
                                    <select
                                        className="w-full bg-transparent px-6 py-4 text-[14px] text-gray-600 outline-none appearance-none cursor-pointer"
                                        value={settings.general.defaultLanguage}
                                        onChange={(e) => handleChange('general.defaultLanguage', e.target.value)}
                                    >
                                        <option value="English">English</option>
                                        <option value="Spanish">Spanish</option>
                                        <option value="French">French</option>
                                    </select>
                                    <LuChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                                </div>
                            </div>
                        </div>

                        {/* Enable multi language */}
                        <div className="flex items-center justify-between pt-2">
                            <span className="text-[15px] font-medium text-gray-700">Enable multi language</span>
                            <div className="flex flex-col items-end gap-2">
                                <div
                                    onClick={() => handleToggle('general.enableMultiLanguage')}
                                    className={`w-11 h-5 rounded-full relative cursor-pointer transition-all duration-300 ${settings.general.enableMultiLanguage ? "bg-[#2e524a]" : "bg-gray-200"}`}
                                >
                                    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${settings.general.enableMultiLanguage ? "left-6.5" : "left-0.5"}`}></div>
                                </div>
                                <span className="text-[12px] text-gray-400">Enable multi language for the website</span>
                            </div>
                        </div>

                        {/* Multi language select */}
                        {settings.general.enableMultiLanguage && (
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                                <div className="space-y-1 mt-4">
                                    <span className="text-[15px] font-medium text-gray-700">Multi language select</span>
                                    <p className="text-[12px] text-gray-400">Select languages for the website</p>
                                </div>
                                <div className="flex-1 max-w-md space-y-3">
                                    <div className="bg-[#f3f4f6]/60 rounded-2xl p-2 min-h-[50px] flex flex-wrap gap-2 items-center px-4">
                                        {settings.general.multiLanguageSelect.map((lang, index) => (
                                            <div key={index} className="bg-white px-3 py-1 rounded-full flex items-center gap-2 border border-gray-100 shadow-sm">
                                                <span className="text-[14px] text-gray-600">{lang}</span>
                                                <span
                                                    onClick={() => handleListRemove('general.multiLanguageSelect', index)}
                                                    className="text-gray-400 cursor-pointer hover:text-gray-600 font-bold"
                                                >
                                                    ×
                                                </span>
                                            </div>
                                        ))}
                                        <input
                                            type="text"
                                            placeholder="Type and enter..."
                                            className="bg-transparent text-[14px] outline-none flex-1 min-w-[100px] py-2"
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter' && e.target.value.trim()) {
                                                    handleListAdd('general.multiLanguageSelect', e.target.value.trim());
                                                    e.target.value = '';
                                                }
                                            }}
                                        />
                                    </div>
                                    <p className="text-[12px] text-gray-400">Type language name and press Enter to add</p>
                                </div>
                            </div>
                        )}

                        {/* Enable multi currency */}
                        <div className="flex items-center justify-between pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700">Enable multi currency</span>
                            <div className="flex flex-col items-end gap-2">
                                <div
                                    onClick={() => handleToggle('general.enableMultiCurrency')}
                                    className={`w-11 h-5 rounded-full relative cursor-pointer transition-all duration-300 ${settings.general.enableMultiCurrency ? "bg-[#2e524a]" : "bg-gray-200"}`}
                                >
                                    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${settings.general.enableMultiCurrency ? "left-6.5" : "left-0.5"}`}></div>
                                </div>
                                <span className="text-[12px] text-gray-400">Enable multi currency for the website</span>
                            </div>
                        </div>

                        {/* Currency select */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Currency select</span>
                            <div className="flex-1 max-w-md space-y-2">
                                <div className="relative group bg-[#f3f4f6]/60 rounded-2xl">
                                    <select
                                        className="w-full bg-transparent px-6 py-4 text-[14px] text-gray-600 outline-none appearance-none cursor-pointer"
                                        value={settings.general.currency}
                                        onChange={(e) => handleChange('general.currency', e.target.value)}
                                    >
                                        <option value="USD">USD ($)</option>
                                        <option value="EUR">EUR (€)</option>
                                        <option value="INR">INR (₹)</option>
                                        <option value="GBP">GBP (£)</option>
                                    </select>
                                    <LuChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                                </div>
                                <p className="text-[12px] text-gray-400">Base currency for the website</p>
                            </div>
                        </div>

                        {/* Currency position */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Currency position</span>
                            <div className="flex-1 max-w-md">
                                <div className="relative group bg-[#f3f4f6]/60 rounded-2xl">
                                    <select
                                        className="w-full bg-transparent px-6 py-4 text-[14px] text-gray-600 outline-none appearance-none cursor-pointer"
                                        value={settings.general.currencyPosition}
                                        onChange={(e) => handleChange('general.currencyPosition', e.target.value)}
                                    >
                                        <option value="Left">Left</option>
                                        <option value="Right">Right</option>
                                        <option value="Left with space">Left with space</option>
                                        <option value="Right with space">Right with space</option>
                                    </select>
                                    <LuChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                                </div>
                            </div>
                        </div>

                        {/* Multi currency select */}
                        {settings.general.enableMultiCurrency && (
                            <div className="flex justify-between pt-10 border-t border-gray-100">
                                <span className="text-[15px] font-medium text-gray-700 mt-4">Multi currency select</span>
                                <div className="flex flex-col items-end gap-3 flex-1 max-w-md">
                                    <div className="w-full space-y-4">
                                        {settings.general.multiCurrencySelect.map((curr, index) => (
                                            <div key={index} className="flex items-center justify-between bg-white rounded-xl px-6 py-3 border border-gray-100 hover:border-gray-200 transition-all group cursor-pointer shadow-[0_2px_10px_-4px_rgba(0,0,0,0.03)]">
                                                <span className="text-[14px] text-gray-500 font-medium">{curr}</span>
                                                <div className="flex items-center gap-3">
                                                    <div
                                                        onClick={() => handleListRemove('general.multiCurrencySelect', index)}
                                                        className="p-1.5 hover:bg-red-50 rounded-lg text-gray-400 hover:text-red-500 transition-all"
                                                    >
                                                        <LuTrash2 size={16} />
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <button
                                        onClick={() => handleListAdd('general.multiCurrencySelect', 'New Currency')}
                                        className="flex items-center gap-2 px-6 py-2.5 border border-[#2e524a] text-[#2e524a] rounded-xl text-[14px] font-bold hover:bg-[#2e524a]/5 transition-all mt-2"
                                    >
                                        <LuPlus size={18} />
                                        <span>Add more</span>
                                    </button>
                                </div>
                            </div>
                        )}

                        {/* Enable RTL */}
                        <div className="flex items-center justify-between pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700">Enable RTL</span>
                            <div className="flex flex-col items-end gap-2">
                                <div
                                    onClick={() => handleToggle('general.enableRtl')}
                                    className={`w-11 h-5 rounded-full relative cursor-pointer transition-all duration-300 ${settings.general.enableRtl ? "bg-[#2e524a]" : "bg-gray-200"}`}
                                >
                                    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-all duration-300 ${settings.general.enableRtl ? "left-6.5" : "left-0.5"}`}></div>
                                </div>
                                <span className="text-[12px] text-gray-400">Enable right to left direction of the web pages</span>
                            </div>
                        </div>

                        {/* Site name */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Site name</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.general.siteName}
                                    onChange={(e) => handleChange('general.siteName', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Site email */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Site email</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.general.siteEmail}
                                    onChange={(e) => handleChange('general.siteEmail', e.target.value)}
                                />
                            </div>
                        </div>

                        {/* Date format */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Date format</span>
                            <div className="flex-1 max-w-md">
                                <div className="relative group bg-[#f3f4f6]/60 rounded-2xl">
                                    <select
                                        className="w-full bg-transparent px-6 py-4 text-[14px] text-gray-600 outline-none appearance-none cursor-pointer"
                                        value={settings.general.dateFormat}
                                        onChange={(e) => handleChange('general.dateFormat', e.target.value)}
                                    >
                                        <option value="December 26, 2025 (F j, Y)">December 26, 2025 (F j, Y)</option>
                                        <option value="2025-12-26 (Y-m-d)">2025-12-26 (Y-m-d)</option>
                                        <option value="26/12/2025 (d/m/Y)">26/12/2025 (d/m/Y)</option>
                                    </select>
                                    <LuChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                                </div>
                            </div>
                        </div>

                        {/* User Address format */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">User Address format</span>
                            <div className="flex-1 max-w-md">
                                <div className="relative group bg-[#f3f4f6]/60 rounded-2xl">
                                    <select
                                        className="w-full bg-transparent px-6 py-4 text-[14px] text-gray-600 outline-none appearance-none cursor-pointer"
                                        value={settings.general.addressFormat}
                                        onChange={(e) => handleChange('general.addressFormat', e.target.value)}
                                    >
                                        <option value="City, Country">City, Country</option>
                                        <option value="Country, City">Country, City</option>
                                    </select>
                                    <LuChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                                </div>
                            </div>
                        </div>

                        {/* Show per page record */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Show per page record</span>
                            <div className="flex-1 max-w-md">
                                <div className="relative group bg-[#f3f4f6]/60 rounded-2xl">
                                    <select
                                        className="w-full bg-transparent px-6 py-4 text-[14px] text-gray-600 outline-none appearance-none cursor-pointer"
                                        value={settings.general.perPage}
                                        onChange={(e) => handleChange('general.perPage', e.target.value)}
                                    >
                                        <option value="10">10</option>
                                        <option value="20">20</option>
                                        <option value="50">50</option>
                                    </select>
                                    <LuChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                                </div>
                            </div>
                        </div>

                        {/* Thousand separator */}
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                            <span className="text-[15px] font-medium text-gray-700 mt-4">Thousand separator</span>
                            <div className="flex-1 max-w-md">
                                <input
                                    type="text"
                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                    value={settings.general.thousandSeparator}
                                    onChange={(e) => handleChange('general.thousandSeparator', e.target.value)}
                                />
                            </div>
                        </div>
                    </div>
                );
            default:
                return (
                    <div className="p-10 h-full flex flex-col items-center justify-center text-center bg-white">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-4 font-bold text-2xl">?</div>
                        <h4 className="text-gray-800 font-bold mb-1">{activeTab}</h4>
                        <p className="text-gray-400 text-sm">Content for this tab is coming soon.</p>
                    </div>
                );
        }
    };


    const renderContent = () => {
        switch (activeCategory) {
            case "AI writer settings":
                return (
                    <div className="flex flex-col h-full">
                        <div className="px-10 border-b border-gray-100 bg-white sticky top-0 z-10">
                            <div className="flex gap-12">
                                {["Profile Settings", "Resume Settings", "Sessions Settings"].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`py-5 text-[15px] font-medium transition-all relative ${activeTab === tab
                                            ? "text-gray-900 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#facc15]"
                                            : "text-gray-400 hover:text-gray-600"
                                            }`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        </div>
                        {renderAiWriterContent()}
                    </div>
                );
            case "Api settings":
                return (
                    <div className="flex flex-col h-full">
                        <div className="px-10 border-b border-gray-100 bg-white shadow-sm sticky top-0 z-10">
                            <div className="flex gap-10 overflow-x-auto no-scrollbar">
                                {["Google map", "Google calendar", "OpenAI", "Social login settings", "Meeting Settings"].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`py-5 text-[15px] font-medium whitespace-nowrap transition-all relative ${activeTab === tab
                                            ? "text-gray-900 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#facc15]"
                                            : "text-gray-400 hover:text-gray-600"
                                            }`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        </div>
                        {renderApiSettingsContent()}
                    </div>
                );
            case "Maintenance":
                return (
                    <div className="flex flex-col h-full bg-white">
                        <div className="p-10 space-y-12">
                            {/* Maintenance mode (Yes/No with Radio) */}
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                                <span className="text-[15px] font-medium text-gray-700 mt-2">Maintenance mode</span>
                                <div className="flex-1 max-w-md space-y-3">
                                    {["Yes", "No"].map((option) => (
                                        <label key={option} className="flex items-center gap-3 cursor-pointer group">
                                            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${(option === "Yes" && settings.maintenance.enabled) || (option === "No" && !settings.maintenance.enabled)
                                                ? "border-[#2e524a]"
                                                : "border-gray-300 group-hover:border-gray-400"
                                                }`}>
                                                {((option === "Yes" && settings.maintenance.enabled) || (option === "No" && !settings.maintenance.enabled)) && <div className="w-2.5 h-2.5 rounded-full bg-[#2e524a]"></div>}
                                            </div>
                                            <input
                                                type="radio"
                                                className="hidden"
                                                checked={(option === "Yes" && settings.maintenance.enabled) || (option === "No" && !settings.maintenance.enabled)}
                                                onChange={() => handleChange('maintenance.enabled', option === "Yes")}
                                            />
                                            <span className="text-[14px] text-gray-600">{option}</span>
                                        </label>
                                    ))}
                                    <p className="text-[12px] text-gray-400 pt-1">Enable/disable maintenance mode</p>
                                </div>
                            </div>

                            {/* Maintenance logo */}
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pt-10 border-t border-gray-100">
                                <span className="text-[15px] font-medium text-gray-700">Maintenance logo</span>
                                <div className="flex flex-col gap-2">
                                    <div className="flex items-center gap-4">
                                        <button className="w-16 h-16 border-2 border-dashed border-gray-200 rounded-xl flex items-center justify-center text-gray-400 hover:border-[#2e524a] hover:text-[#2e524a] transition-all">
                                            <LuPlus className="text-2xl" />
                                        </button>
                                        <div className="w-16 h-16 bg-gray-200 rounded-xl"></div>
                                    </div>
                                    <p className="text-[12px] text-gray-400">You can upload jpg, png file formate only make sure uploading image size is not more than 2MB</p>
                                </div>
                            </div>


                            {/* Maintenance title */}
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                                <span className="text-[15px] font-medium text-gray-700 mt-4">Maintenance title</span>
                                <div className="flex-1 max-w-md space-y-2">
                                    <input
                                        type="text"
                                        className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                        value={settings.maintenance.title}
                                        onChange={(e) => handleChange('maintenance.title', e.target.value)}
                                    />
                                    <p className="text-[12px] text-gray-400">Add maintenance title here</p>
                                </div>
                            </div>

                            {/* Maintenance description */}
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                                <span className="text-[15px] font-medium text-gray-700 mt-4">Maintenance description</span>
                                <div className="flex-1 max-w-md space-y-2">
                                    <textarea
                                        className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none min-h-[100px]"
                                        value={settings.maintenance.description}
                                        onChange={(e) => handleChange('maintenance.description', e.target.value)}
                                    />
                                    <p className="text-[12px] text-gray-400">Add maintenance description here</p>
                                </div>
                            </div>

                            {/* Maintenance email */}
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                                <span className="text-[15px] font-medium text-gray-700 mt-4">Maintenance email</span>
                                <div className="flex-1 max-w-md space-y-2">
                                    <input
                                        type="text"
                                        className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                        value={settings.maintenance.email}
                                        onChange={(e) => handleChange('maintenance.email', e.target.value)}
                                    />
                                    <p className="text-[12px] text-gray-400">Add maintenance email here</p>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case "Mobile App settings":
                return (
                    <div className="p-10 space-y-0 h-full">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-100 py-8 first:pt-0">
                            <span className="text-[15px] font-medium text-gray-700">App logo</span>
                            <div className="flex flex-col items-end gap-3">
                                <div className="flex items-center gap-4">
                                    <label className="w-11 h-11 border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center text-gray-300 hover:border-[#2e524a] hover:text-[#2e524a] transition-all cursor-pointer relative overflow-hidden">
                                        <LuPlus size={20} />
                                        <input type="file" className="hidden" accept="image/*" />
                                    </label>
                                    <div className="w-11 h-11 bg-white border border-gray-100 rounded-lg shadow-sm flex items-center justify-center p-2">
                                        <span className="text-[#5c4ce3] font-black text-lg">L€</span>
                                    </div>
                                </div>
                                <span className="text-[12px] text-gray-400">Add app logo</span>
                            </div>
                        </div>
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-100 py-8">
                            <span className="text-[15px] font-medium text-gray-700">App splash</span>
                            <div className="flex flex-col items-end gap-3">
                                <div className="flex items-center gap-4">
                                    <label className="w-11 h-11 border-2 border-dashed border-gray-200 rounded-lg flex items-center justify-center text-gray-300 hover:border-[#2e524a] hover:text-[#2e524a] transition-all cursor-pointer relative overflow-hidden">
                                        <LuPlus size={20} />
                                        <input type="file" className="hidden" accept="image/*" />
                                    </label>
                                    <div className="w-11 h-11 bg-white border border-gray-100 rounded-lg shadow-sm flex items-center justify-center p-2 opacity-10">
                                        <span className="text-gray-400 font-black text-lg">L€</span>
                                    </div>
                                </div>
                                <span className="text-[12px] text-gray-400">Add app splash</span>
                            </div>
                        </div>
                        {settings.mobileApp.colors.map((item, i) => (
                            <div key={i} className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-100 py-8">
                                <span className="text-[15px] font-medium text-gray-700">{item.label}</span>
                                <div className="flex items-center gap-3 bg-[#f3f4f6]/60 rounded-xl pl-4 pr-3 py-2 min-w-[280px]">
                                    <input
                                        type="text"
                                        className="bg-transparent text-[14px] text-gray-600 outline-none flex-1 uppercase"
                                        value={item.value}
                                        onChange={(e) => handleChange(`mobileApp.colors.${i}.value`, e.target.value)}
                                        maxLength={7}
                                    />
                                    <div className="relative w-6 h-6 rounded-md shadow-sm border border-black/5 overflow-hidden">
                                        <input
                                            type="color"
                                            className="absolute -top-2 -left-2 w-16 h-16 cursor-pointer opacity-0"
                                            value={item.value}
                                            onChange={(e) => handleChange(`mobileApp.colors.${i}.value`, e.target.value)}
                                        />
                                        <div className="w-full h-full pointer-events-none" style={{ backgroundColor: item.value }}></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                );
            case "Broadcasting setting":
                return (
                    <div className="flex flex-col h-full bg-white">
                        <div className="p-10 space-y-12">
                            <div className="flex items-center justify-between gap-6">
                                <span className="text-[15px] font-medium text-gray-700">Chose Broadcasting Driver</span>
                                <div className="flex flex-col items-end gap-2 shrink-0">
                                    <div className="relative group bg-[#f3f4f6]/60 rounded-2xl min-w-[280px]">
                                        <select
                                            className="w-full bg-transparent px-6 py-4 text-[14px] text-gray-600 outline-none appearance-none cursor-pointer"
                                            value={settings.broadcasting.driver}
                                            onChange={(e) => handleChange('broadcasting.driver', e.target.value)}
                                        >
                                            <option value="pusher">Pusher</option>
                                            <option value="reverb">Reverb</option>
                                            <option value="log">Log</option>
                                            <option value="null">Null</option>
                                        </select>
                                        <LuChevronDown className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                                    </div>
                                    <span className="text-[12px] text-gray-400 max-w-[280px] text-right">Set the driver that will be used for sending the notifications.</span>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="space-y-1">
                                    <h4 className="text-[15px] font-bold text-gray-800">Add Pusher keys</h4>
                                    <p className="text-[12px] text-gray-400">Add Pusher keys according to following fields</p>
                                </div>
                                <div className="space-y-10 pt-4">
                                    {[
                                        { label: "Pusher app ID", hint: "Add Pusher app ID", key: "appId" },
                                        { label: "Pusher app key", hint: "Add Pusher app key", key: "key" },
                                        { label: "Pusher app secret", hint: "Add Pusher app secret", key: "secret" },
                                        { label: "Pusher app cluster", hint: "Add Pusher app cluster", key: "cluster" }
                                    ].map((item, i) => (
                                        <div key={i} className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-100 pb-8 last:border-0 last:pb-0">
                                            <span className="text-[15px] font-medium text-gray-700">{item.label}</span>
                                            <div className="flex flex-col items-end gap-2 flex-1 max-w-md">
                                                <input
                                                    type="text"
                                                    placeholder={`Enter ${item.label}`}
                                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] outline-none"
                                                    value={settings.broadcasting.pusher[item.key]}
                                                    onChange={(e) => handleChange(`broadcasting.pusher.${item.key}`, e.target.value)}
                                                />
                                                <span className="text-[12px] text-gray-400">{item.hint}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Reverb keys section */}
                            <div className="space-y-6 pt-10 border-t border-gray-100">
                                <div className="space-y-1">
                                    <h4 className="text-[15px] font-bold text-gray-800">Add Reverb keys</h4>
                                    <p className="text-[12px] text-gray-400">Add Reverb keys according to following fields</p>
                                </div>
                                <div className="space-y-10 pt-4">
                                    {[
                                        { label: "Reverb app ID", hint: "Add Reverb app ID", key: "appId" },
                                        { label: "Reverb app key", hint: "Add Reverb app key", key: "key" },
                                        { label: "Reverb app secret", hint: "Add Reverb app secret", key: "secret" },
                                        { label: "Reverb app host", hint: "Add Reverb app host", key: "host" },
                                        { label: "Reverb app port", hint: "Add Reverb app port", key: "port" },
                                        { label: "Reverb app scheme", hint: "Add Reverb app scheme", key: "scheme" }
                                    ].map((item, i) => (
                                        <div key={i} className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-gray-100 pb-8 last:border-0 last:pb-0">
                                            <span className="text-[15px] font-medium text-gray-700">{item.label}</span>
                                            <div className="flex flex-col items-end gap-2 flex-1 max-w-md">
                                                <input
                                                    type="text"
                                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] outline-none"
                                                    value={settings.broadcasting.reverb[item.key]}
                                                    onChange={(e) => handleChange(`broadcasting.reverb.${item.key}`, e.target.value)}
                                                />
                                                <span className="text-[12px] text-gray-400">{item.hint}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case "Dispute settings":
                return (
                    <div className="flex flex-col h-full bg-white">
                        <div className="p-10 space-y-12">
                            {/* Dispute reasons */}
                            <div className="flex justify-between">
                                <span className="text-[15px] font-medium text-gray-700">Dispute reasons</span>
                                <div className="flex flex-col items-end gap-3 flex-1 max-w-md">
                                    <div className="w-full space-y-4">
                                        {settings.dispute.reasons.map((reason, index) => (
                                            <div key={index} className="flex items-center justify-between bg-[#f3f4f6]/60 rounded-xl px-6 py-3 border border-transparent hover:border-gray-200 transition-all group cursor-pointer">
                                                <input
                                                    type="text"
                                                    className="bg-transparent text-[14px] text-gray-500 font-medium outline-none flex-1"
                                                    value={reason}
                                                    onChange={(e) => handleChange(`dispute.reasons.${index}`, e.target.value)}
                                                />
                                                <div className="flex items-center gap-3">
                                                    <div
                                                        onClick={() => handleListRemove('dispute.reasons', index)}
                                                        className="p-1.5 hover:bg-red-50 rounded-lg text-gray-400 hover:text-red-500 transition-all"
                                                    >
                                                        <LuTrash2 size={16} />
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <button
                                        onClick={() => handleListAdd('dispute.reasons', 'New Dispute Reason')}
                                        className="flex items-center gap-2 px-6 py-2.5 border border-[#2e524a] text-[#2e524a] rounded-xl text-[14px] font-bold hover:bg-[#2e524a]/5 transition-all mt-2"
                                    >
                                        <LuPlus size={18} />
                                        <span>Add more</span>
                                    </button>
                                </div>
                            </div>

                            {/* Dispute messages */}
                            <div className="space-y-10">
                                {[
                                    { label: "Dispute message", key: "disputeMessage" },
                                    { label: "Dispute winner message", key: "disputeWinnerMessage" },
                                    { label: "Dispute loser message", key: "disputeLoserMessage" },
                                    { label: "Pending dispute tooltip message", key: "pendingDisputeTooltip" },
                                    { label: "Close dispute tooltip message", key: "closeDisputeTooltip" }
                                ].map((item, i) => (
                                    <div key={i} className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100 first:pt-0 first:border-0">
                                        <span className="text-[15px] font-medium text-gray-700 mt-4">{item.label}</span>
                                        <div className="flex-1 max-w-md">
                                            <div className="bg-[#f3f4f6]/60 rounded-[20px] p-6">
                                                <textarea
                                                    className="w-full bg-transparent border-none outline-none resize-none text-[15px] text-gray-500 min-h-[50px] leading-relaxed"
                                                    value={settings.dispute.messages[item.key]}
                                                    onChange={(e) => handleChange(`dispute.messages.${item.key}`, e.target.value)}
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                );
            case "Email settings":
                return (
                    <div className="flex flex-col h-full bg-white">
                        <div className="px-10 border-b border-gray-100 bg-white shadow-sm sticky top-0 z-10">
                            <div className="flex border-b border-gray-100 h-16">
                                {["General", "SMTP settings"].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`flex-1 flex items-center justify-center text-[15px] font-medium transition-all relative ${activeTab === tab
                                            ? "text-gray-900 after:absolute after:bottom-0 after:left-1/2 after:-translate-x-1/2 after:w-full after:h-[2px] after:bg-[#facc15]"
                                            : "text-gray-400 hover:text-gray-600"
                                            }`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        </div>
                        {renderEmailSettingsContent()}
                    </div>
                );
            case "Front page settings":
                return (
                    <div className="flex flex-col h-full bg-white">
                        <div className="px-10 border-b border-gray-100 bg-white sticky top-0 z-10">
                            <div className="flex gap-10 overflow-x-auto no-scrollbar border-b border-gray-100 mt-4">
                                {["General", "Main footer settings", "Footer settings v3", "Blog settings", "SEO settings"].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`py-5 text-[15px] font-medium whitespace-nowrap transition-all relative ${activeTab === tab
                                            ? "text-gray-900 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#facc15]"
                                            : "text-gray-400 hover:text-gray-600"
                                            }`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        </div>
                        {renderFrontPageContent()}
                    </div>
                );
            case "GDPR settings":
                return renderGdprContent();
            case "General settings":
                return (
                    <div className="flex flex-col h-full bg-white">
                        <div className="px-10 border-b border-gray-100 bg-white sticky top-0 z-10">
                            <div className="flex gap-10 overflow-x-auto no-scrollbar border-b border-gray-100 mt-4">
                                {["General", "Upload settings", "Media", "Social links", "PDF settings"].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`py-5 text-[15px] font-medium whitespace-nowrap transition-all relative ${activeTab === tab
                                            ? "text-gray-900 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#facc15]"
                                            : "text-gray-400 hover:text-gray-600"
                                            }`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        </div>
                        {renderGeneralSettingsContent()}
                    </div>
                );
            case "Platform fee":
                return (
                    <div className="flex flex-col h-full bg-white">
                        <div className="p-10 space-y-12">
                            {/* Platform fee title */}
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                                <span className="text-[15px] font-medium text-gray-700 mt-4">Platform fee title</span>
                                <div className="flex-1 max-w-md space-y-2">
                                    <input
                                        type="text"
                                        className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                        value={settings.platformFee.title}
                                        onChange={(e) => handleChange('platformFee.title', e.target.value)}
                                    />
                                    <p className="text-[12px] text-gray-400">This title will be displayed wherever the platform fee is mentioned.</p>
                                </div>
                            </div>
                            {/* Platform fee amount */}
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                                <span className="text-[15px] font-medium text-gray-700 mt-4">Platform fee</span>
                                <div className="flex-1 max-w-md space-y-2">
                                    <input
                                        type="text"
                                        className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                        value={settings.platformFee.amount}
                                        onChange={(e) => handleChange('platformFee.amount', e.target.value)}
                                    />
                                    <p className="text-[12px] text-gray-400">Set the percentage to be used as the platform fee.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case "Social settings":
                return (
                    <div className="flex flex-col h-full bg-white">
                        <div className="p-10 space-y-12">
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                                <span className="text-[15px] font-medium text-gray-700 mt-4">Social platforms</span>
                                <div className="flex-1 max-w-md">
                                    <div className="relative">
                                        <div
                                            className="w-full bg-[#f3f4f6]/60 rounded-2xl px-4 py-3 text-[14px] text-gray-600 outline-none min-h-[56px] flex flex-wrap gap-2 items-center cursor-pointer"
                                            onClick={() => setShowSocialDropdown(!showSocialDropdown)}
                                        >
                                            {settings.socialSettings.platforms.map((platform, idx) => (
                                                <span key={idx} className="bg-white px-3 py-1.5 rounded-lg shadow-sm flex items-center gap-2 text-[13px] font-medium text-gray-700">
                                                    {platform}
                                                    <LuX
                                                        className="cursor-pointer hover:text-red-500 text-gray-400 text-sm"
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            handleListRemove('socialSettings.platforms', idx);
                                                        }}
                                                    />
                                                </span>
                                            ))}
                                            <div className="ml-auto">
                                                <LuChevronDown className="text-gray-400" />
                                            </div>
                                        </div>

                                        {showSocialDropdown && (
                                            <div className="absolute top-full left-0 w-full bg-white shadow-xl rounded-2xl mt-2 p-2 border border-gray-100 z-50 animate-in fade-in zoom-in-95 duration-200">
                                                {["Facebook", "Instagram", "X/Twitter", "LinkedIn", "YouTube", "Pinterest", "TikTok"].filter(p => !settings.socialSettings.platforms.includes(p)).map((option) => (
                                                    <div
                                                        key={option}
                                                        className="px-4 py-3 hover:bg-gray-50 rounded-xl cursor-pointer text-[14px] text-gray-600 transition-colors"
                                                        onClick={() => {
                                                            handleListAdd('socialSettings.platforms', option);
                                                            setShowSocialDropdown(false);
                                                        }}
                                                    >
                                                        {option}
                                                    </div>
                                                ))}
                                                {["Facebook", "Instagram", "X/Twitter", "LinkedIn", "YouTube", "Pinterest", "TikTok"].filter(p => !settings.socialSettings.platforms.includes(p)).length === 0 && (
                                                    <div className="px-4 py-3 text-[14px] text-gray-400 text-center">
                                                        All platforms selected
                                                    </div>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                    <p className="text-[12px] text-gray-400 mt-2">Select social platforms to show on your site</p>
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case "Lernen settings":
                return (
                    <div className="flex flex-col h-full bg-white">
                        <div className="px-10 border-b border-gray-100 bg-white sticky top-0 z-10">
                            <div className="flex gap-10 overflow-x-auto no-scrollbar border-b border-gray-100 mt-4">
                                {["General", "Help to find tutors", "Tips to review", "Tips for booking"].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`py-5 text-[15px] font-medium whitespace-nowrap transition-all relative ${activeTab === tab
                                            ? "text-gray-900 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#facc15]"
                                            : "text-gray-400 hover:text-gray-600"
                                            }`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        </div>
                        {renderLernenSettingsContent()}
                    </div>
                );
            case "Script & style settings":
                return (
                    <div className="flex flex-col h-full bg-white">
                        <div className="p-10 space-y-12">
                            {/* Header scripts */}
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
                                <span className="text-[15px] font-medium text-gray-700 mt-4">Header scripts</span>
                                <div className="flex-1 max-w-2xl space-y-2">
                                    <textarea
                                        className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none min-h-[150px] font-mono"
                                        placeholder="Add header scripts here"
                                        value={settings.scriptAndStyle.headerScripts}
                                        onChange={(e) => handleChange('scriptAndStyle.headerScripts', e.target.value)}
                                    />
                                </div>
                            </div>
                            {/* Footer scripts */}
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                                <span className="text-[15px] font-medium text-gray-700 mt-4">Footer scripts</span>
                                <div className="flex-1 max-w-2xl space-y-2">
                                    <textarea
                                        className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none min-h-[150px] font-mono"
                                        placeholder="Add footer scripts here"
                                        value={settings.scriptAndStyle.footerScripts}
                                        onChange={(e) => handleChange('scriptAndStyle.footerScripts', e.target.value)}
                                    />
                                </div>
                            </div>
                            {/* Custom styles */}
                            <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100">
                                <span className="text-[15px] font-medium text-gray-700 mt-4">Custom styles</span>
                                <div className="flex-1 max-w-2xl space-y-2">
                                    <textarea
                                        className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none min-h-[150px] font-mono"
                                        placeholder="Add custom styles here"
                                        value={settings.scriptAndStyle.customStyles}
                                        onChange={(e) => handleChange('scriptAndStyle.customStyles', e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                );
            case "Sidebar menu settings":
                return (
                    <div className="flex flex-col h-full bg-white">
                        <div className="px-10 border-b border-gray-100 bg-white sticky top-0 z-10">
                            <div className="flex gap-10 overflow-x-auto no-scrollbar border-b border-gray-100 mt-4">
                                {["Tutor menus", "Student menus"].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`py-5 text-[15px] font-medium whitespace-nowrap transition-all relative ${activeTab === tab
                                            ? "text-gray-900 after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#facc15]"
                                            : "text-gray-400 hover:text-gray-600"
                                            }`}
                                    >
                                        {tab}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="p-10 space-y-12">
                            {activeTab === "Tutor menus" && (
                                <div className="space-y-10">
                                    {[
                                        { label: "Dashboard menu text", key: "dashboard", placeholder: "Enter dashboard menu text" },
                                        { label: "Profile settings menu text", key: "profileSettings", placeholder: "Enter profile settings menu text" },
                                        { label: "Manage bookings menu text", key: "manageBookings", placeholder: "Enter manage bookings menu text" },
                                        { label: "Inbox menu text", key: "inbox", placeholder: "Enter inbox menu text" },
                                        { label: "Payouts menu text", key: "payouts", placeholder: "Enter payouts menu text" },
                                        { label: "Invoices menu text", key: "invoices", placeholder: "Enter invoices menu text" },
                                        { label: "Disputes menu text", key: "disputes", placeholder: "Enter disputes menu text" }
                                    ].map((item, i) => (
                                        <div key={i} className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100 first:pt-0 first:border-0">
                                            <span className="text-[15px] font-medium text-gray-700 mt-4">{item.label}</span>
                                            <div className="flex-1 max-w-md space-y-2">
                                                <input
                                                    type="text"
                                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                                    placeholder={item.placeholder}
                                                    value={settings.sidebarMenu.tutor[item.key]}
                                                    onChange={(e) => handleChange(`sidebarMenu.tutor.${item.key}`, e.target.value)}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                            {activeTab === "Student menus" && (
                                <div className="space-y-10">
                                    {[
                                        { label: "Dashboard menu text", key: "dashboard", placeholder: "Enter dashboard menu text" },
                                        { label: "Profile settings menu text", key: "profileSettings", placeholder: "Enter profile settings menu text" },
                                        { label: "My courses menu text", key: "myCourses", placeholder: "Enter my courses menu text" },
                                        { label: "Inbox menu text", key: "inbox", placeholder: "Enter inbox menu text" },
                                        { label: "Purchases menu text", key: "purchases", placeholder: "Enter purchases menu text" }
                                    ].map((item, i) => (
                                        <div key={i} className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100 first:pt-0 first:border-0">
                                            <span className="text-[15px] font-medium text-gray-700 mt-4">{item.label}</span>
                                            <div className="flex-1 max-w-md space-y-2">
                                                <input
                                                    type="text"
                                                    className="w-full bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                                    placeholder={item.placeholder}
                                                    value={settings.sidebarMenu.student[item.key]}
                                                    onChange={(e) => handleChange(`sidebarMenu.student.${item.key}`, e.target.value)}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                );
            case "Color settings":
                return (
                    <div className="flex flex-col h-full bg-white">
                        <div className="p-10 space-y-12">
                            {[
                                { label: "Primary theme color", hint: "Base color for the application's primary design elements.", key: "primaryTheme" },
                                { label: "Body background color", hint: "Background color of the application's main body area.", key: "bodyBackground" },
                                { label: "Footer background color", hint: "Background color for the footer section.", key: "footerBackground" },
                                { label: "Footer text color", hint: "Text color used in the footer section.", key: "footerText" },
                                { label: "Authentication pages background color", hint: "Background color for authentication (login/register) pages.", key: "authBackground" },
                                { label: "Light text color", hint: "Text color for light theme or light backgrounds.", key: "lightText" },
                                { label: "Body text color", hint: "General text color for the application.", key: "bodyText" },
                                { label: "Heading text color", hint: "Color used for headings across the platform.", key: "headingText" },
                                { label: "Button color (white)", hint: "Text color for buttons with white background.", key: "buttonTextWhite" },
                                { label: "Button color (black)", hint: "Text color for buttons with black background.", key: "buttonTextBlack" },
                                { label: "Button background color", hint: "Background color for button elements.", key: "buttonBackground" }
                            ].map((item, i) => (
                                <div key={i} className="flex flex-col md:flex-row md:items-start justify-between gap-6 pt-10 border-t border-gray-100 first:pt-0 first:border-0">
                                    <span className="text-[15px] font-medium text-gray-700 mt-4">{item.label}</span>
                                    <div className="flex-1 max-w-md space-y-3">
                                        <div className="flex items-center gap-3">
                                            <input
                                                type="text"
                                                className="flex-1 bg-[#f3f4f6]/60 rounded-2xl px-6 py-4 text-[14px] text-gray-600 outline-none"
                                                value={settings.colorSettings[item.key]}
                                                onChange={(e) => handleChange(`colorSettings.${item.key}`, e.target.value)}
                                            />
                                            <div
                                                className="w-12 h-12 rounded-xl shadow-sm border border-gray-100 shrink-0"
                                                style={{ backgroundColor: settings.colorSettings[item.key] }}
                                            />
                                        </div>
                                        <p className="text-[12px] text-gray-400">{item.hint}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            default:
                return (
                    <div className="p-10 h-full flex flex-col items-center justify-center text-center">
                        <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 mb-4 font-bold text-2xl">?</div>
                        <h4 className="text-gray-800 font-bold mb-1">{activeCategory}</h4>
                        <p className="text-gray-400 text-sm">Detailed settings for this category are coming soon.</p>
                    </div>
                );
        }
    };

    return (
        <div className="flex flex-col lg:flex-row gap-8 animate-in fade-in duration-500 pb-10">
            <div className="w-full lg:w-72 shrink-0 space-y-2 text-[#4b5563]">
                <div className="bg-white/50 p-2 rounded-[32px] border border-gray-50/50 space-y-1">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => {
                                setActiveCategory(cat);
                                if (cat === "AI writer settings") setActiveTab("Profile Settings");
                                if (cat === "Api settings") setActiveTab("Google map");
                                if (cat === "Email settings") setActiveTab("General");
                                if (cat === "Front page settings") setActiveTab("General");
                                if (cat === "Front page settings") setActiveTab("General");
                                if (cat === "General settings") setActiveTab("General");
                                if (cat === "Lernen settings") setActiveTab("General");
                                if (cat === "Sidebar menu settings") setActiveTab("Tutor menus");
                            }}
                            className={`w-full text-left px-6 py-3.5 rounded-full text-[14px] font-semibold transition-all duration-300 ${activeCategory === cat
                                ? "bg-white text-gray-900 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.08)]"
                                : "text-gray-500 hover:text-gray-800"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex-1 bg-white rounded-[40px] border border-gray-100 shadow-sm overflow-hidden flex flex-col min-h-[700px]">
                <div className="px-10 py-8 border-b border-gray-50 flex items-center justify-between bg-white shrink-0">
                    <div className="space-y-1">
                        <h2 className="text-[18px] font-bold text-gray-800">{activeCategory}</h2>
                        <p className="text-[13px] text-gray-400 font-medium">LiveExpertai</p>
                    </div>
                    <div className="flex items-center gap-6">
                        <span className="text-[14px] font-medium text-gray-400 cursor-pointer hover:text-gray-600 transition-colors">Reset all</span>
                        <div className="flex items-center gap-3">
                            <button className="px-7 py-2.5 border border-[#2e524a] text-[#2e524a] rounded-xl text-[13px] font-bold hover:bg-[#2e524a]/5 transition-all">
                                Reset section
                            </button>
                            <button
                                onClick={handleSave}
                                className="px-7 py-2.5 bg-[#2e524a] text-white rounded-xl text-[13px] font-bold hover:bg-[#24413b] transition-all shadow-sm"
                            >
                                Save changes
                            </button>
                        </div>
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto custom-scrollbar">
                    {renderContent()}
                </div>

                <div className="px-10 py-8 border-t border-gray-50 flex items-center justify-end gap-6 bg-white shrink-0">
                    <span className="text-[14px] font-medium text-gray-400 cursor-pointer hover:text-gray-600 transition-colors">Reset all</span>
                    <div className="flex items-center gap-3">
                        <button className="px-7 py-2.5 border border-[#2e524a] text-[#2e524a] rounded-xl text-[13px] font-bold hover:bg-[#2e524a]/5 transition-all">
                            Reset section
                        </button>
                        <button
                            onClick={handleSave}
                            className="px-7 py-2.5 bg-[#2e524a] text-white rounded-xl text-[13px] font-bold hover:bg-[#24413b] transition-all shadow-sm"
                        >
                            Save changes
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
