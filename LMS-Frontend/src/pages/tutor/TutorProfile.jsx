import React, { useRef, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import TutorProfileNavbar from "./components/TutorProfileNavbar";
import heroImg from "../../assets/Tutorprofile.png";
import invoiceImg from "../../assets/invoice.png";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { HiLocationMarker, HiGlobe, HiStar, HiChat } from "react-icons/hi";

import { api } from "../../utils/api";

export default function TutorProfile() {
  const { tutorId } = useParams();
  const navigate = useNavigate();
  const [activeResumeTab, setActiveResumeTab] = useState("Education");
  const introRef = useRef(null);
  const availabilityRef = useRef(null);
  const resumeRef = useRef(null);
  const reviewsRef = useRef(null);
  const [activeTab, setActiveTab] = React.useState("intro");


  const scrollTo = (ref, tab) => {
    setActiveTab(tab);
    if (!ref || !ref.current) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    // Increased offset to 160 to account for Navbar (72px) + Tab Bar (approx 60px) + gap
    const top = ref.current.getBoundingClientRect().top + window.scrollY - 160;
    window.scrollTo({ top, behavior: "smooth" });
  };

  const [showFilter, setShowFilter] = useState(false);
  const [sessionType, setSessionType] = useState("");
  const [subject, setSubject] = useState("");

  const [searchTerm, setSearchTerm] = useState("");

  const getActiveResumeData = () => {
    let data = [];
    if (activeResumeTab === "Education") data = resume.education;
    else if (activeResumeTab === "Experience") data = resume.experience;
    else data = resume.certifications;

    if (!searchTerm) return data;
    return data.filter(item =>
      (item.degree || item.role || item.title || "").toLowerCase().includes(searchTerm) ||
      (item.college || item.company || "").toLowerCase().includes(searchTerm)
    );
  };

  const handlePageSearch = (term) => {
    const t = term.toLowerCase().trim();
    setSearchTerm(t);

    // Dynamic Scrolling based on keywords
    if (t === "about" || t === "intro") scrollTo(introRef, "intro");
    else if (t === "availability" || t === "schedule") scrollTo(availabilityRef, "availability");
    else if (t === "resume" || t === "experience" || t === "education") scrollTo(resumeRef, "resume");
    else if (t === "reviews" || t === "ratings") scrollTo(reviewsRef, "reviews");
  };

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [weeklySchedule, setWeeklySchedule] = useState([]);

  // 🚀 BACKEND READY: Fetch weekly slots starting from selectedDate
  useEffect(() => {
    const fetchSchedule = async () => {
      try {
        const targetId = tutorId || "current";
        const formattedDate = selectedDate.toISOString().split('T')[0];
        const res = await api.get(`/tutors/${targetId}/availability?startDate=${formattedDate}`);

        if (res.data && Array.isArray(res.data)) {
          setWeeklySchedule(res.data);
          return;
        }
      } catch (err) {
        // Fallback to mock generator if API is not ready
        generateMockSchedule();
      }
    };

    const generateMockSchedule = () => {
      const days = [];
      const baseDate = new Date(selectedDate);

      for (let i = 0; i < 7; i++) {
        const d = new Date(baseDate);
        d.setDate(d.getDate() + i);

        // Mock: Sessions for all days
        let slots = ["6:00 - 7:00pm", "7:00 - 8:00pm", "8:00 - 9:00pm"];

        days.push({
          fullDate: d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' }),
          dayName: d.toLocaleDateString('en-GB', { weekday: 'short' }),
          slots: slots
        });
      }
      setWeeklySchedule(days);
    };

    fetchSchedule();
  }, [selectedDate, tutorId]);
  useEffect(() => {
    if (tutorId) {
      console.log(`Fetching profile data for Tutor ID: ${tutorId}`);

      // 🚀 BACKEND TODO: Uncomment and map api.get('/tutor/profile/:id') here when ready.
    }
  }, [tutorId]);

  const [tutorProfile, setTutorProfile] = useState({
    name: "Rupali Beesaveni",
    location: "Mumbai, India",
    isOnline: false,
    lastSeen: "2 hours ago",
    title: "Certified Power Dev (Dataverse + SP)",
    rating: 4.8,
    reviews: 12,
    sessions: 45,
    skills: "Web Development",
    languages: "ENG",
    about: "Certified Power Platform Developer with experience in Power Apps, Dataverse, SharePoint, Azure, APIs, and D365 CRM.",
    avatarUrl: null,
  });

  const [resume, setResume] = useState({
    education: [
      { id: 1, degree: "Bachelor of Technology in Computer Science", college: "Example University", year: "2018-2022" },
      { id: 2, degree: "Master of Science in Information Systems", college: "Example University", year: "2022-2024" }
    ],
    experience: [
      { id: 1, role: "Senior Power Platform Developer", company: "Tech Solutions Inc.", duration: "2022 - Present" },
      { id: 2, role: "Junior Developer", company: "App Innovators", duration: "2020 - 2022" }
    ],
    certifications: [
      { id: 1, title: "Microsoft Certified: Power Platform Developer Associate", college: "Microsoft", year: "2023" },
      { id: 2, title: "Microsoft Certified: Power Apps + Dynamics 365 Developer", college: "Microsoft", year: "2022" }
    ],
  });

  const [mockReviews, setMockReviews] = useState([
    {
      id: 1,
      studentName: "John Doe",
      rating: 5,
      date: "Oct 12, 2023",
      comment: "Rupali is a great tutor! She explained complex Power Apps concepts very clearly. Highly recommended!",
      avatar: null
    },
    {
      id: 2,
      studentName: "Jane Smith",
      rating: 4,
      date: "Sep 25, 2023",
      comment: "Very helpful session. I learned a lot about Dataverse relationships.",
      avatar: null
    }
  ]);

  const [error, setError] = useState(null);

  const [loading, setLoading] = useState(true);

  // ---------- FETCH DATA (BACKEND READY) ----------
  useEffect(() => {
    const fetchTutorData = async () => {
      setLoading(true);
      try {
        // use the tutorId from URL if available, otherwise fetch default/self
        const targetId = tutorId || "current";
        const [profileRes, resumeRes, reviewsRes] = await Promise.all([
          api.get(`/tutors/${targetId}/profile`),
          api.get(`/tutors/${targetId}/resume`),
          api.get(`/tutors/${targetId}/reviews`)
        ]);

        if (profileRes.data) {
          setTutorProfile({
            ...profileRes.data,
            name: profileRes.data.fullName || profileRes.data.name,
            title: profileRes.data.title || "Tutor",
            location: profileRes.data.location || "Remote",
            languages: profileRes.data.languages || "English",
            about: profileRes.data.bio || profileRes.data.about || "No bio available.",
            avatarUrl: profileRes.data.avatarUrl || null,
          });
        }

        if (resumeRes.data) {
          setResume(resumeRes.data);
        }

        if (reviewsRes.data) {
          setMockReviews(reviewsRes.data);
        }

      } catch (err) {
        console.error("Using mock tutor profile data for development:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchTutorData();
  }, [tutorId]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  if (error) return <p className="text-center py-20 text-red-500">{error}</p>;
  if (!tutorProfile) return null;
  return (
    <>
      <TutorProfileNavbar onSearch={handlePageSearch} />

      <div className="min-h-screen bg-white">
        {/* SOCIAL STYLE HERO HEADER */}
        <div className="bg-white mb-2">
          {/* Cover Image Banner */}
          <div className="h-[240px] w-full bg-gray-800 relative overflow-hidden">
            <img src="https://images.unsplash.com/photo-1497215728101-856f4ea42174?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" alt="Cover" className="w-full h-full object-cover opacity-90" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
          </div>

          <div className="max-w-[1100px] mx-auto px-6 relative">
            <div className="flex flex-col md:flex-row items-center md:items-end -mt-16 mb-6 gap-6">

              {/* Avatar */}
              <div className="relative z-10 flex-shrink-0">
                <div className="w-40 h-40 rounded-full border-[6px] border-white shadow-lg overflow-hidden bg-white flex items-center justify-center">
                  {tutorProfile.avatarUrl ? (
                    <img src={tutorProfile.avatarUrl} className="w-full h-full object-cover" alt="" />
                  ) : (
                    <span className="text-5xl font-bold text-indigo-600">{tutorProfile.name.charAt(0)}</span>
                  )}
                </div>
                {/* Online Indicator */}
                {tutorProfile.isOnline && (
                  <div className="absolute bottom-5 right-1 w-6 h-6 bg-green-500 border-4 border-white rounded-full" title="Online now"></div>
                )}
              </div>

              {/* Profile Info */}
              <div className="flex-1 pb-2 pt-4 md:pt-20 text-center md:text-left">
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 flex flex-col md:flex-row items-center gap-2 mb-1">
                  {tutorProfile.name}
                  {tutorId && <span className="text-sm font-normal text-gray-400 bg-gray-100 px-2 py-1 rounded-full">#{tutorId}</span>}
                </h1>
                <p className="text-lg text-gray-600 font-medium mb-3">{tutorProfile.title}</p>

                <div className="flex flex-wrap justify-center md:justify-start items-center gap-5 text-sm text-gray-500 font-medium">
                  <div className="flex items-center gap-1.5">
                    <HiLocationMarker className="w-4 h-4 text-gray-400" /> {tutorProfile.location}
                  </div>
                  {!tutorProfile.isOnline && (
                    <div className="flex items-center gap-1.5">
                      <span className="text-gray-400 text-base">🕒</span> {`Last seen: ${tutorProfile.lastSeen}`}
                    </div>
                  )}
                  <div className="flex items-center gap-1.5">
                    <HiGlobe className="w-4 h-4 text-gray-400" /> {tutorProfile.languages}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <HiStar className="w-4 h-4 text-amber-400" />
                    <span className="text-gray-900 font-bold">{tutorProfile.rating}</span>
                    <span className="text-gray-500">({tutorProfile.reviews} reviews)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-gray-400" /> {tutorProfile.sessions} Sessions
                  </div>
                </div>
              </div>

              {/* Right Actions - Removed as per user request */}
              <div className="pb-4 hidden md:block">
              </div>
            </div>
          </div>
        </div>


        {/* STICKY TAB NAV */}
        <div className="sticky top-[72px] z-40 bg-white border-t border-b">
          <div className="max-w-[1100px] mx-auto px-6">
            <div className="flex gap-8 items-end py-4 overflow-x-auto scrollbar-hide">
              <nav className="flex w-full justify-between items-center gap-6 min-w-max">
                <button
                  type="button"
                  onClick={() => scrollTo(introRef, "intro")}
                  className="relative text-lg font-semibold text-gray-700 whitespace-nowrap focus:outline-none"
                >
                  Introduction
                  {activeTab === "intro" && (
                    <span className="absolute left-0 -bottom-3 h-[4px] w-full bg-[#5F4AE3] rounded-full" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => scrollTo(availabilityRef, "availability")}
                  className="relative text-lg font-semibold text-gray-700 whitespace-nowrap focus:outline-none"
                >
                  Availability
                  {activeTab === "availability" && (
                    <span className="absolute left-0 -bottom-3 h-[4px] w-full bg-[#5F4AE3] rounded-full" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveResumeTab("Education");
                    scrollTo(resumeRef, "resume");
                  }}
                  className="relative text-lg font-semibold text-gray-700 whitespace-nowrap focus:outline-none"
                >
                  Resume Highlights
                  {activeTab === "resume" && (
                    <span className="absolute left-0 -bottom-3 h-[4px] w-full bg-[#5F4AE3] rounded-full" />
                  )}
                </button>


                <button
                  type="button"
                  onClick={() => scrollTo(reviewsRef, "reviews")}
                  className="relative text-lg font-semibold text-gray-700 whitespace-nowrap focus:outline-none"
                >
                  Reviews
                  {activeTab === "reviews" && (
                    <span className="absolute left-0 -bottom-3 h-[4px] w-full bg-[#5F4AE3] rounded-full" />
                  )}
                </button>
              </nav>


            </div>
          </div>
        </div>

        {/* CONTENT SECTIONS */}
        <div className="max-w-[1100px] mx-auto px-6 pb-20 space-y-10">
          {/* INTRODUCTION */}
          <section ref={introRef} className="pt-4">
            <h2 className="text-xl font-bold mb-2">About Me</h2>
            <div className="bg-white rounded-xl p-5 text-sm text-gray-600">
              {tutorProfile.about}
            </div>
          </section>

          {/* AVAILABILITY */}
          <section ref={availabilityRef}>
            <div className="flex items-center justify-start gap-10 mb-2">
              <h2 className="text-xl font-bold">Availability</h2>
            </div>

            {/* CALENDAR + TIMEZONE BOX (your code) */}
            <div className="bg-white rounded-xl p-6">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
                <div className="flex flex-wrap gap-3 items-center">
                  <button className="px-4 py-2 bg-gray-100 rounded-lg">
                    &lt; Today &gt;
                  </button>

                  <div className="px-4 py-2 bg-gray-50 rounded-lg">
                    <DatePicker
                      selected={selectedDate}
                      onChange={(date) => setSelectedDate(date)}
                      dateFormat="MMMM d, yyyy"
                      className="px-4 py-2 bg-gray-50 rounded-lg cursor-pointer"
                    />

                  </div>
                </div>

                <div className="flex items-center gap-3 relative">
                  <input
                    placeholder="Choose Time Zone"
                    className="px-4 py-2 border rounded-lg"
                  />

                  {/* FILTER BUTTON */}
                  <button
                    onClick={() => setShowFilter((prev) => !prev)}
                    className="px-3 py-2 border rounded-lg hover:bg-gray-100"
                    aria-label="Filter"
                  >
                    {/* clean slider icon */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-gray-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M4 6h16M6 12h12M10 18h4"
                      />
                    </svg>
                  </button>

                  {/* FILTER DROPDOWN */}
                  {showFilter && (
                    <div className="absolute right-0 top-full mt-3 bg-white rounded-3xl shadow-xl p-8 w-[420px] z-50">

                      {/* Select Session Type */}
                      <div className="mb-6">
                        <p className="text-gray-600 mb-2 font-medium">
                          Select Session Type
                        </p>
                        <select
                          value={sessionType}
                          onChange={(e) => setSessionType(e.target.value)}
                          className="w-full bg-gray-100 rounded-xl px-4 py-3 text-gray-600 focus:outline-none"
                        >
                          <option value="">Show all Type</option>
                          <option value="1-1">1 : 1 Session</option>
                          <option value="group">Group Session</option>
                        </select>
                      </div>

                      {/* Select Subject */}
                      <div className="mb-8">
                        <p className="text-gray-600 mb-2 font-medium">
                          Select a Subject
                        </p>
                        <select
                          value={subject}
                          onChange={(e) => setSubject(e.target.value)}
                          className="w-full bg-gray-100 rounded-xl px-4 py-3 text-gray-600 focus:outline-none"
                        >
                          <option value="">Select a Subject</option>
                          <option value="ml">Machine Learning</option>
                          <option value="dl">Deep Learning</option>
                          <option value="python">Python</option>
                        </select>
                      </div>

                      {/* Apply Filter */}
                      <button
                        className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold"
                        onClick={() => setShowFilter(false)}
                      >
                        Apply Filter
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* WEEKLY SCHEDULE GRID */}
              <div className="overflow-x-auto pb-4">
                <div className="min-w-[800px] grid grid-cols-7 gap-4">
                  {weeklySchedule.map((day, idx) => (
                    <div key={idx} className="flex flex-col gap-4">
                      {/* Day Header */}
                      <div className="text-center py-2">
                        <p className="text-sm font-semibold text-gray-700">{day.fullDate}</p>
                        <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider">{day.dayName}</p>
                      </div>

                      {/* Slots Column */}
                      <div className="flex flex-col gap-3">
                        {day.slots.length > 0 ? (
                          day.slots.map((slot, sIdx) => (
                            <button
                              key={sIdx}
                              className="relative p-3 bg-[#EBF4E5] border-l-4 border-[#76A651] text-left hover:bg-[#D9EBD0] transition group rounded shadow-sm overflow-hidden min-h-[84px] flex flex-col justify-between"
                            >
                              <div className="flex justify-between items-start">
                                <span className="text-[#3E5D2A] font-bold text-[11px] uppercase tracking-wide">Available</span>
                                <HiChat className="text-[#76A651] w-4 h-4 opacity-70 group-hover:opacity-100 transition" />
                              </div>
                              <div className="text-[#3E5D2A] font-medium text-sm leading-tight mt-1">
                                {slot}
                              </div>
                            </button>
                          ))
                        ) : (
                          <div className="bg-[#F8F9E8] rounded-xl py-8 px-2 text-center border border-[#E9EDC9]">
                            <p className="text-[#A3AD62] font-semibold text-[11px] uppercase tracking-wider">No Session</p>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div className="flex flex-wrap gap-4 sm:gap-10 mb-2 text-lg font-semibold">
            {["Education", "Experience", "Certifications & Awards"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveResumeTab(tab)}
                className={
                  activeResumeTab === tab
                    ? "text-black border-b-2 border-indigo-600"
                    : "text-gray-500"
                }
              >
                {tab}
              </button>
            ))}
          </div>



          {/* RESUME HIGHLIGHTS */}
          <section ref={resumeRef}>
            <h2 className="text-xl font-bold mb-2">
              {activeResumeTab}
            </h2>


            <div className="bg-white rounded-xl p-5">
              {(() => {
                const data = getActiveResumeData();

                if (data.length === 0) {
                  return (
                    <div className="bg-[#FBF1D6] rounded-xl p-10 text-center">
                      <img
                        src={invoiceImg}
                        alt="no-records"
                        className="mx-auto w-24 mb-4 opacity-80"
                      />
                      <p className="font-semibold text-gray-800">
                        No details added yet
                      </p>
                      <p className="text-sm text-gray-600 mt-2">
                        Resume information will appear here once available.
                      </p>
                    </div>
                  );
                }

                return (
                  <div className="space-y-2.5">
                    {data.map((item, index) => (
                      <div
                        key={index}
                        className="border rounded-lg p-4 bg-gray-50"
                      >
                        <p className="font-semibold">
                          {item.degree || item.role || item.title}
                        </p>
                        <p className="text-sm text-gray-600">
                          {item.college || item.company}
                        </p>
                        <p className="text-xs text-gray-500">
                          {item.year || item.duration}
                        </p>
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>

          </section>

          {/* REVIEWS */}
          <section ref={reviewsRef} className="pb-10">
            <h2 className="text-xl font-bold mb-2">Student Review</h2>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Left Side: Summary */}
              <div className="md:col-span-1 bg-[#FBF1D6] rounded-xl p-6 h-fit">
                <div className="text-5xl font-bold">{tutorProfile.rating}</div>
                <div className="text-sm mt-1 text-gray-700 font-medium">
                  Average Rating
                </div>
                <div className="mt-4 space-y-3 text-sm">
                  {[5, 4, 3, 2, 1].map((n) => (
                    <div key={n} className="flex items-center gap-3">
                      <div className="w-12 text-gray-600 font-semibold">{n} stars</div>
                      <div className="flex-1 h-2 bg-white rounded-full overflow-hidden">
                        <div
                          className="h-full bg-amber-400 rounded-full"
                          style={{ width: n === 5 ? '85%' : n === 4 ? '15%' : '0%' }}
                        ></div>
                      </div>
                      <div className="w-8 text-right text-gray-600 font-medium">{n === 5 ? '10' : n === 4 ? '2' : '0'}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Right Side: List of Reviews */}
              <div className="md:col-span-2 space-y-4">
                {mockReviews
                  .filter(review =>
                    !searchTerm ||
                    review.studentName.toLowerCase().includes(searchTerm) ||
                    review.comment.toLowerCase().includes(searchTerm)
                  )
                  .map((review) => (
                    <div key={review.id} className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition">
                      <div className="flex justify-between items-start mb-4">
                        <div className="flex items-center gap-3">
                          <div className="w-11 h-11 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center font-bold text-indigo-600">
                            {review.studentName.charAt(0)}
                          </div>
                          <div>
                            <h4 className="font-bold text-gray-900">{review.studentName}</h4>
                            <p className="text-xs text-gray-500 font-medium">{review.date}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1 text-amber-500 bg-amber-50 px-2.5 py-1 rounded-lg">
                          <HiStar className="w-4 h-4" />
                          <span className="font-bold text-sm tracking-tight">{review.rating}.0</span>
                        </div>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">
                        "{review.comment}"
                      </p>
                    </div>
                  ))}

                {mockReviews.length === 0 && (
                  <div className="bg-gray-50 rounded-xl p-10 text-center border-2 border-dashed border-gray-200">
                    <p className="text-gray-500 font-medium">No reviews yet.</p>
                  </div>
                )}
              </div>
            </div>
          </section>
        </div>

      </div>
    </>
  );
}
