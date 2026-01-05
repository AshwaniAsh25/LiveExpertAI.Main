import React, { useState, useEffect } from "react";
import Slider from "react-slick";
import { useSearchParams, useNavigate } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { HiStar, HiPlay } from "react-icons/hi";
import { IoChevronDown } from "react-icons/io5";
import { api } from "../utils/api";

// Course Images
import reactImg from "../assets/courses/react.png";
import sqlImg from "../assets/courses/sql.png";
import powerappsImg from "../assets/courses/powerapps.png";
import uxuiImg from "../assets/courses/uxui.png";
import javascriptImg from "../assets/courses/javascript.png";


// MOCK DATA for Courses (Updated with Category for Navbar Filter)
const COURSES = [
    {
        id: 1,
        title: "POWER APPS PORTAL: Hide a specific element in profile page using Javascript",
        tutor: "Lio",
        role: "Senior Technology Consultant| Power Platform Developer |Dynamic 365 CRM",
        duration: "2 Hours 30 min",
        rating: 4.9,
        reviews: 52,
        price: "2,599",
        image: powerappsImg,
        language: "English",
        level: "Beginner",
        category: "Development"
    },
    {
        id: 2,
        title: "REACT.JS: THE COMPLETE COURSE FOR BEGINNERS",
        tutor: "Lio",
        role: "Senior Technology Consultant| React Developer |",
        duration: "2 Hours 30 min",
        rating: 4.9,
        reviews: 52,
        price: "2,599",
        image: reactImg,
        language: "Spanish",
        level: "Beginner",
        category: "Development"
    },
    {
        id: 3,
        title: "Frontend Developer UI/UX Developer |",
        tutor: "Lio",
        role: "Frontend Developer UI/UX Developer |",
        duration: "2 Hours 30 min",
        rating: 4.9,
        reviews: 52,
        price: "2,599",
        image: uxuiImg,
        language: "English",
        level: "Intermediate",
        category: "Design"
    },
    {
        id: 4,
        title: "Learn SQL (Structured Query Language)",
        tutor: "Lio",
        role: "Learn SQL (Structured Query Language) to store, retrieve, and manage data efficiently in relational databases.",
        duration: "2 Hours 30 min",
        rating: 4.9,
        reviews: 52,
        price: "2,599",
        image: sqlImg,
        language: "English",
        level: "Advanced",
        category: "Development"
    },
    {
        id: 5,
        title: "Master JavaScript - Fundamentals",
        tutor: "Lio",
        role: "Master JavaScript, the programming language of the web. This course covers variables, loops, functions.",
        duration: "2 Hours 30 min",
        rating: 4.9,
        reviews: 52,
        price: "2,599",
        image: javascriptImg,
        language: "French",
        level: "Beginner",
        category: "Development"
    },
    {
        id: 6,
        title: "Advanced CSS and Sass",
        tutor: "Lio",
        role: "Frontend Developer | CSS Expert",
        duration: "2 Hours 30 min",
        rating: 4.8,
        reviews: 45,
        price: "2,199",
        image: uxuiImg,
        language: "English",
        level: "Advanced",
        category: "Design"
    },
    {
        id: 7,
        title: "Python for Data Science",
        tutor: "Lio",
        role: "Data Scientist | Python Expert",
        duration: "3 Hours 15 min",
        rating: 4.7,
        reviews: 30,
        price: "2,999",
        image: javascriptImg,
        language: "English",
        level: "Intermediate",
        category: "Development"
    },
    {
        id: 8,
        title: "Machine Learning A-Z",
        tutor: "Lio",
        role: "AI Researcher | ML Engineer",
        duration: "5 Hours",
        rating: 4.9,
        reviews: 120,
        price: "3,499",
        image: sqlImg,
        language: "English",
        level: "Advanced",
        category: "Development"
    },
    // --- DUPLICATED & VARIED MOCK DATA ---
    {
        id: 9,
        title: "Power Apps Portal (Session 2)",
        tutor: "Lio",
        role: "Senior Technology Consultant| Power Platform Developer |Dynamic 365 CRM",
        duration: "2 Hours 30 min",
        rating: 4.9,
        reviews: 52,
        price: "2,599",
        image: powerappsImg,
        language: "Spanish",
        level: "Intermediate",
        category: "Development"
    },
    {
        id: 10,
        title: "REACT.JS (Session 2)",
        tutor: "Lio",
        role: "Senior Technology Consultant| React Developer |",
        duration: "6 Hours",
        rating: 4.9,
        reviews: 52,
        price: "2,599",
        image: reactImg,
        language: "English",
        level: "Beginner",
        category: "Development"
    },
    {
        id: 11,
        title: "Frontend Developer (Session 2)",
        tutor: "Lio",
        role: "Frontend Developer UI/UX Developer |",
        duration: "2 Hours 30 min",
        rating: 4.9,
        reviews: 52,
        price: "2,599",
        image: uxuiImg,
        language: "English",
        level: "Intermediate",
        category: "Design"
    },
    {
        id: 12,
        title: "Learn SQL (Session 2)",
        tutor: "Lio",
        role: "Learn SQL (Structured Query Language) to store, retrieve, and manage data efficiently in relational databases.",
        duration: "4 Hours",
        rating: 4.9,
        reviews: 52,
        price: "2,599",
        image: sqlImg,
        language: "German",
        level: "Beginner",
        category: "Development"
    },
    {
        id: 13,
        title: "Master JavaScript (Session 2)",
        tutor: "Lio",
        role: "Master JavaScript, the programming language of the web. This course covers variables, loops, functions.",
        duration: "2 Hours 30 min",
        rating: 4.9,
        reviews: 52,
        price: "2,599",
        image: javascriptImg,
        language: "English",
        level: "Advanced",
        category: "Development"
    },
    {
        id: 14,
        title: "Advanced CSS (Session 2)",
        tutor: "Lio",
        role: "Frontend Developer | CSS Expert",
        duration: "2 Hours 30 min",
        rating: 4.8,
        reviews: 45,
        price: "2,199",
        image: uxuiImg,
        language: "English",
        level: "Intermediate",
        category: "Design"
    },
    {
        id: 15,
        title: "Python (Session 2)",
        tutor: "Lio",
        role: "Data Scientist | Python Expert",
        duration: "3 Hours 15 min",
        rating: 4.7,
        reviews: 30,
        price: "2,999",
        image: javascriptImg,
        language: "English",
        level: "Beginner",
        category: "Development"
    },
    {
        id: 16,
        title: "ML A-Z (Session 2)",
        tutor: "Lio",
        role: "AI Researcher | ML Engineer",
        duration: "7 Hours",
        rating: 4.9,
        reviews: 120,
        price: "3,499",
        image: sqlImg,
        language: "Spanish",
        level: "Advanced",
        category: "Development"
    }
];

// Configuration for Filters
const FILTERS_CONFIG = {
    // Key must match state key. Label is display. Options are values.
    Language: ["All", "English", "Spanish", "French", "German"],
    Duration: ["All", "< 3 Hours", "3 - 5 Hours", "> 5 Hours"],
    Levels: ["All", "Beginner", "Intermediate", "Advanced"]
};

// Helper Component for Course Card
const CourseCard = ({ course, navigate }) => {
    const handleBookNow = () => {
        // Extract key words from title for filtering (e.g. "React" from "REACT.JS")
        const subject = course.title.split(":")[0].split(" ")[0].toLowerCase();
        navigate(`/find-tutor?search=${subject}`);
    };

    return (
        <div className="px-3 pb-6 pt-2 h-full">
            <div className="bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.08)] hover:shadow-lg transition-all border border-gray-100 overflow-hidden h-full flex flex-col group p-4 gap-3">
                {/* Card Image */}
                <div className="relative h-40 w-full overflow-hidden rounded-lg bg-gray-200">
                    <img
                        src={course.image}
                        alt={course.title}
                        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    />
                </div>

                {/* Card Content */}
                <div className="flex flex-col flex-1 pl-1">
                    <p className="text-xs font-medium text-gray-500 mb-1">{course.tutor}</p>
                    <h3 className="text-sm font-semibold text-gray-800 leading-snug line-clamp-3 mb-3 min-h-[3.6em]">
                        {course.role}
                    </h3>

                    <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
                        <div className="bg-gray-500 rounded-full p-0.5 text-white">
                            <HiPlay size={8} className="ml-0.5" />
                        </div>
                        <span>{course.duration}</span>
                    </div>

                    <div className="flex items-center gap-1 text-xs mb-3">
                        <HiStar className="text-black text-sm" />
                        <span className="font-bold text-gray-900">{course.rating}</span>
                        <span className="text-gray-400">({course.reviews})</span>
                    </div>

                    <button
                        onClick={handleBookNow}
                        className="w-full bg-[#5d56d1] hover:bg-[#4b44b8] text-white text-xs font-semibold py-2.5 rounded-full transition-colors mt-auto"
                    >
                        Book Now
                    </button>
                </div>
            </div>
        </div>
    );
};

export default function AvailableCourses() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const topicFilter = searchParams.get("topic");
    const searchQuery = searchParams.get("search");

    // State for courses
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // Filter States
    const [openFilter, setOpenFilter] = useState(null);
    const [selectedFilters, setSelectedFilters] = useState({
        Language: null,
        Duration: null,
        Levels: null
    });

    // Fetch courses from backend
    useEffect(() => {
        const fetchCourses = async () => {
            try {
                setLoading(true);
                const res = await api.get("/courses?page=1&pageSize=100");

                // Handle response structure
                const responseData = res.data.data || res.data;
                const coursesData = responseData.items || responseData.Items || [];

                // Map backend data to frontend structure
                const mappedCourses = coursesData.map((course, index) => ({
                    id: course.id || course.Id || index,
                    title: course.title || course.Title || "Course",
                    tutor: course.tutorName || course.TutorName || "Instructor",
                    role: course.description || course.Description || "",
                    duration: course.duration || "2 Hours 30 min",
                    rating: course.rating || 4.5,
                    reviews: course.reviewCount || 0,
                    price: course.price || "2,599",
                    image: course.thumbnailUrl || course.ThumbnailUrl || reactImg,
                    language: course.language || "English",
                    level: course.level || course.Level || "Beginner",
                    category: course.category || "Development"
                }));

                setCourses(mappedCourses);
                setError(null);
            } catch (err) {
                console.error("Failed to fetch courses:", err);
                setError("Failed to load courses");
                // Fallback to empty array or could use mock data
                setCourses([]);
            } finally {
                setLoading(false);
            }
        };

        fetchCourses();
    }, []);

    // Close filters on outside click
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (!event.target.closest('.filter-group')) {
                setOpenFilter(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Filtering Logic
    const filteredCourses = courses.filter((course) => {
        // Search Query Filter (searches in title, role, and tutor name)
        if (searchQuery && searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            const matchesSearch =
                course.title.toLowerCase().includes(query) ||
                course.role.toLowerCase().includes(query) ||
                course.tutor.toLowerCase().includes(query);
            if (!matchesSearch) return false;
        }

        // Navbar Topic Filter
        if (topicFilter && course.category !== topicFilter) {
            return false;
        }

        // Language Filter
        if (selectedFilters.Language && selectedFilters.Language !== "All" && course.language !== selectedFilters.Language) {
            return false;
        }
        // Levels Filter
        if (selectedFilters.Levels && selectedFilters.Levels !== "All" && course.level !== selectedFilters.Levels) {
            return false;
        }
        // Duration Filter
        if (selectedFilters.Duration && selectedFilters.Duration !== "All") {
            const hours = parseInt(course.duration);
            if (selectedFilters.Duration === "< 3 Hours") return hours < 3;
            if (selectedFilters.Duration === "3 - 5 Hours") return hours >= 3 && hours <= 5;
            if (selectedFilters.Duration === "> 5 Hours") return hours > 5;
        }
        return true;
    });

    // Split Logic (Applies to Filtered Result)
    const half = Math.ceil(filteredCourses.length / 2);
    const topRowCourses = filteredCourses.slice(0, half);
    const bottomRowCourses = filteredCourses.slice(half);

    // Slider Settings
    const settings = {
        dots: true,
        infinite: filteredCourses.length > 4, // Only infinite if enough items
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 4,
        arrows: false,
        responsive: [
            { breakpoint: 1280, settings: { slidesToShow: 3, slidesToScroll: 3 } },
            { breakpoint: 1024, settings: { slidesToShow: 2, slidesToScroll: 2 } },
            { breakpoint: 640, settings: { slidesToShow: 1, slidesToScroll: 1 } }
        ]
    };

    const handleFilterSelect = (key, value) => {
        setSelectedFilters(prev => ({ ...prev, [key]: value }));
        setOpenFilter(null);
    };

    return (
        <div className="min-h-screen bg-white font-sans pb-20">

            {/* Page Content */}
            <div className="max-w-7xl mx-auto px-6 pt-24">

                {/* Header Section */}
                <div className="relative flex flex-col items-center justify-center mb-10 mt-4 z-40">
                    <h1 className="text-3xl font-bold text-black mb-6 md:mb-0">
                        Available Courses
                        {topicFilter && <span className="text-gray-400 font-normal ml-2 text-lg">({topicFilter})</span>}
                        {searchQuery && <span className="text-gray-400 font-normal ml-2 text-lg">- "{searchQuery}"</span>}
                    </h1>

                    {/* Functional Filters */}
                    <div className="md:absolute md:right-0 md:top-1/2 md:-translate-y-1/2 flex gap-3 z-50">
                        {Object.keys(FILTERS_CONFIG).map((key) => (
                            <div key={key} className="relative group filter-group">
                                <button
                                    onClick={() => setOpenFilter(openFilter === key ? null : key)}
                                    className={`flex items-center gap-2 px-4 py-1.5 border rounded-full text-sm transition-colors ${selectedFilters[key] && selectedFilters[key] !== "All"
                                        ? "bg-indigo-50 border-indigo-200 text-indigo-700 font-medium"
                                        : "bg-white border-gray-200 text-gray-500 hover:border-gray-400"
                                        }`}
                                >
                                    {selectedFilters[key] && selectedFilters[key] !== "All" ? selectedFilters[key] : key}
                                    <IoChevronDown size={14} />
                                </button>

                                {/* Dropdown Menu */}
                                {openFilter === key && (
                                    <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg border border-gray-100 rounded-lg py-1 z-50 animate-fadeIn text-sm">
                                        {FILTERS_CONFIG[key].map(option => (
                                            <div
                                                key={option}
                                                onClick={() => handleFilterSelect(key, option)}
                                                className={`px-4 py-2 cursor-pointer hover:bg-gray-50 ${selectedFilters[key] === option ? 'text-indigo-600 font-medium' : 'text-gray-700'}`}
                                            >
                                                {option}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Loading State */}
                {loading ? (
                    <div className="text-center py-20 text-gray-500">
                        Loading courses...
                    </div>
                ) : error ? (
                    <div className="text-center py-20 text-red-500">
                        {error}
                    </div>
                ) : filteredCourses.length > 0 ? (
                    <div className="py-4">

                        {/* Top Row Slider */}
                        {topRowCourses.length > 0 && (
                            <div className="mb-8">
                                <Slider {...settings} key={`top-${filteredCourses.length}`}>
                                    {/* Key forces re-render on filter change to recalibrate slider */}
                                    {topRowCourses.map((course) => (
                                        <CourseCard key={course.id} course={course} navigate={navigate} />
                                    ))}
                                </Slider>
                            </div>
                        )}

                        {/* Bottom Row Slider */}
                        {bottomRowCourses.length > 0 && (
                            <div>
                                <Slider {...settings} key={`bottom-${filteredCourses.length}`}>
                                    {bottomRowCourses.map((course) => (
                                        <CourseCard key={course.id} course={course} navigate={navigate} />
                                    ))}
                                </Slider>
                            </div>
                        )}

                    </div>
                ) : (
                    <div className="text-center py-20 text-gray-500">
                        No courses found matching filters.
                        {topicFilter && <div>Topic: {topicFilter}</div>}
                    </div>
                )}

                {/* Custom Styles for Slick Dots */}
                <style>{`
          .slick-prev, .slick-next { display: none !important; }
          .slick-dots li { margin: 0 4px; }
          .slick-dots li button:before { font-size: 10px; color: #e5e7eb; opacity: 1; content: '•'; }
          .slick-dots li.slick-active button:before { color: #5d56d1; font-size: 14px; content: '•'; }
          .slick-slide > div { margin: 0 10px; }
          .slick-list { margin: 0 -13px; }
          .slick-slide { height: auto; }
        `}</style>
            </div>
        </div>
    );
}
