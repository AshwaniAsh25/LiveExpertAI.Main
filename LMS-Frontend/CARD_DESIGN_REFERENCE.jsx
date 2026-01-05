import powerBI from "../assets/modules/powerbi.png";
import crm from "../assets/modules/crm.png";
import powerApps from "../assets/modules/microsoft-power-apps.png";

// Add to tutors array - update with category icons
const tutors = [
    {
        id: 1,
        image: step1,
        name: "Finance & Operations",
        role: "Functional Consultant",
        badges: ["MB-310", "MB-300"],
        company: "Microsoft",
        companyLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/200px-Microsoft_logo.svg.png",
        flag: "🇮🇳",
        bgColor: "bg-purple-50",
        categoryIcon: powerBI
    },
    // ... rest of tutors with similar structure
];

// JSX for the card
<div
    key={tutor.id}
    className="group min-w-[280px] max-w-[280px] flex-shrink-0 bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-pointer"
    data-aos="fade-up"
>
    {/* IMAGE SECTION WITH COLORED BACKGROUND AND ICON */}
    <div className={`${tutor.bgColor} pt-6 pb-0 px-6 relative`}>
        {/* Category Icon - Bottom Left */}
        <div className="absolute bottom-4 left-6 w-12 h-12 bg-white rounded-xl shadow-md flex items-center justify-center p-2">
            <img src={tutor.categoryIcon} alt="category" className="w-full h-full object-contain" />
        </div>

        {/* Professional Photo */}
        <img
            src={tutor.image}
            alt={tutor.name}
            className="w-full h-64 object-cover object-top rounded-t-3xl"
        />
    </div>

    {/* CONTENT SECTION */}
    <div className="p-6 space-y-4">
        {/* Title */}
        <h3 className="font-bold text-gray-900 text-base leading-tight">
            {tutor.name}
        </h3>

        {/* Role/Subtitle */}
        <p className="text-sm text-gray-500">
            {tutor.role}
        </p>

        {/* Certification Badges - Outlined Pills */}
        <div className="flex flex-wrap gap-2 pt-2">
            {tutor.badges.map((badge, idx) => (
                <span
                    key={idx}
                    className="px-4 py-1.5 bg-white text-blue-600 text-xs font-semibold rounded-full border-2 border-blue-200"
                >
                    {badge}
                </span>
            ))}
        </div>

        {/* Worked With Section */}
        <div className="pt-4">
            <p className="text-xs text-gray-900 font-semibold mb-3">
                Worked with:
            </p>
            <div className="flex items-center justify-between">
                <img
                    src={tutor.companyLogo}
                    alt={tutor.company}
                    className="h-6 object-contain"
                    onError={(e) => {
                        e.target.style.display = 'none';
                    }}
                />
                <span className="text-2xl">{tutor.flag}</span>
            </div>
        </div>
    </div>
</div>
