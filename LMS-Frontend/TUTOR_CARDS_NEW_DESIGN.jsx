{/* HORIZONTAL SCROLL AREA */ }
<div
    id="tutor-slider"
    className="flex gap-5 overflow-x-auto no-scrollbar scroll-smooth px-10 py-6"
>
    {tutors.map((tutor) => (
        <div
            key={tutor.id}
            className="group min-w-[240px] max-w-[240px] flex-shrink-0 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-pointer"
            data-aos="fade-up"
        >
            {/* IMAGE SECTION WITH COLORED BACKGROUND */}
            <div className={`${tutor.bgColor} pt-8 pb-4 px-6 flex justify-center items-end`}>
                <div className="relative">
                    <img
                        src={tutor.image}
                        alt={tutor.name}
                        className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg"
                    />
                </div>
            </div>

            {/* CONTENT SECTION */}
            <div className="p-5 space-y-3">
                {/* Name/Title */}
                <h3 className="font-semibold text-gray-900 text-sm leading-tight text-center min-h-[32px]">
                    {tutor.name}
                </h3>

                {/* Role */}
                <p className="text-[11px] text-gray-500 text-center leading-tight min-h-[30px]">
                    {tutor.role}
                </p>

                {/* Skill Badges */}
                <div className="flex flex-wrap justify-center gap-1.5 pt-1">
                    {tutor.badges.map((badge, idx) => (
                        <span
                            key={idx}
                            className="px-2 py-0.5 bg-blue-50 text-blue-600 text-[9px] font-semibold rounded border border-blue-100"
                        >
                            {badge}
                        </span>
                    ))}
                </div>

                {/* Worked With Section */}
                <div className="pt-4 border-t border-gray-100 mt-3">
                    <p className="text-[9px] text-gray-400 font-semibold mb-2.5 uppercase tracking-wide">
                        Worked with:
                    </p>
                    <div className="flex items-center justify-between px-1">
                        <div className="h-7 flex items-center">
                            <img
                                src={tutor.companyLogo}
                                alt={tutor.company}
                                className="max-h-5 object-contain opacity-70 group-hover:opacity-100 transition-opacity duration-300"
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                }}
                            />
                        </div>
                        <span className="text-lg">{tutor.flag}</span>
                    </div>
                </div>
            </div>
        </div>
    ))}

</div>
