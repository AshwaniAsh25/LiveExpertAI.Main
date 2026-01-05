import React, { useState, useEffect } from "react";
import { HiOutlineSearch, HiOutlineFilter, HiPlay, HiClock, HiArrowLeft } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import { api } from "../../utils/api";

// Import Course Images
import reactImg from "../../assets/courses/react.png";
import nodeImg from "../../assets/courses/javascript.png"; // Using JS as placeholder for Node
import pythonImg from "../../assets/courses/sql.png"; // Using SQL as placeholder or generic
import uxuiImg from "../../assets/courses/uxui.png";

export default function StudentCourses() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  useEffect(() => {
    // Fetch enrolled courses (Mocking specific student data)
    const fetchCourses = async () => {
      try {
        setLoading(true);
        // BACKEND INTEGRATION NOTE:
        // Once the real endpoint is connected, this 'try' block will execute successfully.
        // The mock data in the 'catch' block will strictly be used as a fallback.
        // Ensure the backend returns data in the format: { courses: [ { id, title, instructor, thumbnail, progress... } ] }
        const res = await api.get("/student/my-courses");
        if (res.data) {
          setCourses(res.data.courses || []);
        }
      } catch (err) {
        console.error("Failed to fetch courses, using mock data:", err);
        // MOCK DATA for "specific student"
        setCourses([
          {
            id: 101,
            title: "Advanced React Patterns",
            instructor: "Sarah Drasner",
            thumbnail: reactImg,
            progress: 75,
            totalLessons: 20,
            completedLessons: 15,
            lastAccessed: "2 hours ago",
            status: "In Progress"
          },
          {
            id: 102,
            title: "Node.js Microservices",
            instructor: "Stephen Grider",
            thumbnail: nodeImg, // Replaced with JS image
            progress: 30,
            totalLessons: 45,
            completedLessons: 13,
            lastAccessed: "1 day ago",
            status: "In Progress"
          },
          {
            id: 103,
            title: "Python for Data Science",
            instructor: "Jose Portilla",
            thumbnail: pythonImg, // Replaced with SQL/Data image
            progress: 100,
            totalLessons: 60,
            completedLessons: 60,
            lastAccessed: "1 week ago",
            status: "Completed"
          },
          {
            id: 104,
            title: "UI/UX Design Fundamentals",
            instructor: "Gary Simon",
            thumbnail: uxuiImg,
            progress: 0,
            totalLessons: 12,
            completedLessons: 0,
            lastAccessed: "Never",
            status: "Not Started"
          }
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.instructor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === "All" || course.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="p-8 max-w-7xl mx-auto min-h-screen bg-gray-50">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 bg-white rounded-full shadow-sm hover:shadow-md transition text-gray-700 hover:text-indigo-600"
          >
            <HiArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Enrolled Courses</h1>
            <p className="text-gray-500 mt-1">Continue where you left off</p>
          </div>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative">
            <HiOutlineSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search my courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none w-full sm:w-64"
            />
          </div>

          <div className="relative">
            <HiOutlineFilter className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="pl-10 pr-8 py-2 border rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none appearance-none bg-white cursor-pointer"
            >
              <option value="All">All Status</option>
              <option value="In Progress">In Progress</option>
              <option value="Completed">Completed</option>
              <option value="Not Started">Not Started</option>
            </select>
          </div>
        </div>
      </div>

      {/* Course Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-white rounded-2xl shadow-sm p-4 h-80 animate-pulse">
              <div className="h-40 bg-gray-200 rounded-xl mb-4"></div>
              <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      ) : filteredCourses.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          <p className="text-xl font-semibold">No courses found</p>
          <p>Try enrolling in new courses from the marketplace!</p>
          <button onClick={() => navigate('/available-courses')} className="mt-4 px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
            Browse Courses
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map(course => (
            <div key={course.id} className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
              {/* Thumbnail */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-indigo-600 shadow-sm">
                  {course.status}
                </div>

                {/* Play Overlay (Visual Only) */}
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-indigo-600 shadow-lg">
                    <HiPlay size={24} className="ml-1" />
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">{course.title}</h3>
                <p className="text-sm text-gray-500 mb-4">By <span className="font-medium text-gray-700">{course.instructor}</span></p>

                {/* Progress */}
                <div className="mt-auto">
                  <div className="flex justify-between text-xs font-semibold text-gray-500 mb-1">
                    <span>{course.progress}% Completed</span>
                    <span>{course.completedLessons}/{course.totalLessons} Lessons</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2 overflow-hidden mb-4">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ${course.progress === 100 ? 'bg-green-500' : 'bg-indigo-600'}`}
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                    <div className="flex items-center gap-1.5 text-xs text-gray-400">
                      <HiClock size={14} />
                      <span>Last accessed {course.lastAccessed}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
