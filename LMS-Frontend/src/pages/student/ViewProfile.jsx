import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../../utils/api";
import { useAuth } from "../../context/AuthContext";
import {
  HiOutlineDownload,
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineLocationMarker,
  HiOutlineCake,
  HiOutlineGlobeAlt,
  HiOutlineAcademicCap,
  HiOutlineChat,
  HiOutlineSearch
} from "react-icons/hi";
import logo from "../../assets/home/logo.png";

export default function ViewProfile() {
  // MOCK DATA (Initial State) - Synced with Dashboard
  const initialStudentState = {
    firstName: "Steeve",
    lastName: "Joseph",
    studentId: "LMS-LE2501",
    country: "India",
    memberSince: "2025",
    email: "SteeveJoshep@gmail.com",
    phone: "+91098765432",
    dob: "20/07/2000",
    city: "Hyderbad",
    educationLevel: "English",
    preferredLanguage: "English",
    status: "Active",
    avatar: "https://i.pravatar.cc/150?img=12",
    stats: {
      enrolled: 4,
      inProgress: 3,
      completed: 1,
      certificates: 1
    },
    skills: ["Python", "HTML", "CSS", "Java", "Problem solving"],
    courses: [
      { id: 101, title: "Advanced React Patterns", code: "Cert Vr -11124", progress: 75, status: "In Progress", timeAgo: "2 days Ago", color: "bg-green-500" },
      { id: 102, title: "Node.js Microservices", code: "Cert Vr -11124", progress: 30, status: "In Progress", timeAgo: "2 days Ago", color: "bg-purple-500" },
      { id: 103, title: "Python For Beginners", code: "Cert Vr -11124", progress: 65, status: "In Progress", timeAgo: "2 days Ago", color: "bg-red-500" },
      { id: 104, title: "Java Full Stack Development", code: "Cert Vr -11124", progress: 50, status: "Completed", timeAgo: "1 week Ago", color: "bg-blue-600" },
    ],
    timeline: {
      time: "10 : 45 AM",
      activity: "Completed Lessons Loops in python"
    },
    certificates: [
      { id: 1, title: "Java Full Stack Development", issuedOn: "12 march -2025", certId: "CERT-PY-112125", verified: true }
    ],
    adminNotes: [
      "Student s Consistent and active.",
      "Show Strong Backend Skills",
      "Need improvement in UIUX assignment"
    ]
  };

  const navigate = useNavigate();
  const { logout } = useAuth();

  // Initialize with mock data immediately so UI is instant
  const [student, setStudent] = useState(initialStudentState);

  // New States for Search and Filter
  const [searchQuery, setSearchQuery] = useState("");
  const [courseFilter, setCourseFilter] = useState("All");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get("/student/profile");
        if (res.data) {
          setStudent(res.data);
        }
      } catch (err) {
        console.error("Failed to fetch profile (using mock data)", err);
        // No need to setStudent here essentially, as it's already set to mock data
      }
    };

    fetchProfile();
  }, []);

  /* ================= HANDLERS (BACKEND READY) ================= */
  const handleMessageStudent = () => {
    // 🚀 BACKEND READY: Redirect to chat or open modal
    console.log("Messaging student:", student.studentId);
    alert("Chat system initialization... (Backend integration ready)");
  };

  const handleDownloadReport = async () => {
    // 🚀 BACKEND READY: Trigger PDF download
    console.log("Downloading report for:", student.studentId);
    // window.open(`${import.meta.env.VITE_API_URL}/student/report/${student.studentId}`, '_blank');
    alert("Generating Student Report PDF...");
  };

  const handleViewCourse = (courseId) => {
    // 🚀 BACKEND READY: Navigate to course details
    console.log("Viewing course:", courseId);
    navigate(`/student/courses`);
  };

  const handleDownloadCertificate = (certId) => {
    // 🚀 BACKEND READY: Trigger certificate download
    console.log("Downloading certificate:", certId);
    // window.open(`${import.meta.env.VITE_API_URL}/student/certificate/${certId}`, '_blank');
    alert(`Downloading Certificate ${certId}...`);
  };

  const handleResetProgress = async () => {
    if (window.confirm("Are you sure you want to reset this student's progress? This action cannot be undone.")) {
      try {
        // 🚀 BACKEND READY: reset call
        // await api.post(`/student/reset-progress/${student.studentId}`);
        alert("Progress reset request sent to backend.");
      } catch (err) {
        alert("Failed to reset progress.");
      }
    }
  };

  if (!student) return null;

  // Filter Logic
  const filteredCourses = student.courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      course.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = courseFilter === "All" || course.status === courseFilter;
    return matchesSearch && matchesFilter;
  });

  const filteredSkills = student.skills.filter(skill =>
    skill.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#FBFBFB] font-sans text-gray-800">

      {/* HEADER */}
      <nav className="bg-white border-b px-6 lg:px-16 py-4 flex items-center justify-between sticky top-0 z-50 gap-4">
        <div className="flex items-center flex-shrink-0">
          <Link to="/">
            <img src={logo} alt="LiveExpert" className="h-8" />
          </Link>
        </div>

        {/* SEARCH BAR */}
        <div className="flex-1 max-w-lg mx-auto relative hidden md:block">
          <HiOutlineSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search courses, skills, or student details..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-50 border border-gray-200 rounded-full py-2.5 pl-12 pr-6 text-sm outline-none focus:border-indigo-500 focus:bg-white transition-all shadow-sm"
          />
        </div>

        <div className="flex items-center gap-4 flex-shrink-0">
          <button
            onClick={() => {
              logout();
              navigate("/");
            }}
            className="px-6 py-2 bg-[#FDECEC] text-[#D72A2A] rounded-lg text-sm font-bold hover:bg-[#FBDADA] transition border border-[#FBDADA]"
          >
            Logout
          </button>
        </div>
      </nav>

      <div className="max-w-[1400px] mx-auto px-6 py-10">

        <div className="grid lg:grid-cols-12 gap-8 items-start">

          {/* LEFT COLUMN (8 cols) */}
          <div className="lg:col-span-9 space-y-10">

            {/* PROFILE CARD */}
            <div className="bg-white rounded-[2rem] border shadow-sm p-8 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex flex-col md:flex-row items-center gap-8">
                <img
                  src={student.avatar}
                  alt="Profile"
                  className="w-32 h-32 rounded-3xl object-cover shadow-lg"
                />
                <div className="text-center md:text-left">
                  <h1 className="text-3xl font-bold mb-2">{student.firstName} {student.lastName}</h1>
                  <div className="flex flex-wrap justify-center md:justify-start items-center gap-4 text-gray-500 text-lg mb-4">
                    <span>Student ID : <span className="font-semibold text-gray-700">{student.studentId}</span></span>
                  </div>
                  <div className="flex flex-wrap justify-center md:justify-start items-center gap-6 text-gray-400">
                    <div className="flex items-center gap-2">
                      <HiOutlineLocationMarker className="w-6 h-6" />
                      <span className="text-lg font-medium">{student.country}</span>
                    </div>
                    <span className="text-lg">Member since: {student.memberSince}</span>
                    <span className="bg-[#46D381] text-white text-xs px-4 py-1.5 rounded-lg font-bold">Active</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 w-full md:w-auto">

                <button
                  onClick={handleDownloadReport}
                  className="flex items-center justify-center gap-2 px-8 py-3 bg-white border border-gray-200 text-gray-700 rounded-xl font-bold shadow-sm hover:bg-gray-50 transition"
                >
                  <HiOutlineDownload className="w-5 h-5" />
                  Download Report
                </button>
              </div>
            </div>

            {/* ACADEMIC OVERVIEW */}
            <div>
              <h2 className="text-2xl font-bold mb-6">Academic Overview</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: "Enrolled Courses", value: student.stats.enrolled, percent: 50, color: "bg-green-500" },
                  { label: "In Progress", value: student.stats.inProgress, percent: 1, color: "bg-blue-600", max: 3 },
                  { label: "Completed", value: student.stats.completed, percent: student.stats.completed, color: "bg-orange-500", max: student.stats.enrolled },
                  { label: "Certificates Earned", value: student.stats.certificates, percent: 3, color: "bg-green-300", max: 3 },
                ].map((stat, i) => (
                  <div key={i} className="bg-white rounded-2xl border shadow-sm p-6">
                    <p className="text-xs text-black font-bold mb-4">{stat.label}</p>
                    <p className="text-4xl font-bold mb-6">{stat.value}</p>
                    <div className="relative pt-1">
                      <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-gray-100">
                        <div style={{ width: `${(stat.percent / (stat.max || 100)) * 100}%` }} className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${stat.color}`}></div>
                      </div>
                      <div className="flex justify-end">
                        <span className="text-[10px] text-gray-400">{stat.percent}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* COURSE PROGRESS */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Course Progress</h2>
                <div className="relative">
                  <select
                    value={courseFilter}
                    onChange={(e) => setCourseFilter(e.target.value)}
                    className="bg-white border border-gray-200 rounded-lg px-4 py-1.5 text-xs text-gray-600 outline-none shadow-sm cursor-pointer hover:border-gray-300 transition appearance-none pr-8"
                  >
                    <option value="All">All Status</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Completed">Completed</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-gray-400">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {filteredCourses.length > 0 ? (
                  filteredCourses.map((course) => (
                    <div key={course.id} className="bg-white rounded-[1.5rem] border shadow-sm p-5 flex flex-col md:flex-row items-center justify-between gap-6 hover:shadow-md transition">
                      <div className="flex items-center gap-5 w-full md:w-auto">
                        <img src={student.avatar} alt="" className="w-16 h-16 rounded-xl object-cover" />
                        <div>
                          <h4 className="font-bold text-gray-800">{course.title}</h4>
                          <p className="text-xs text-gray-400 mt-1">Course : {course.code}</p>
                        </div>
                      </div>

                      <div className="flex-1 max-w-md w-full">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xl font-bold">{course.progress}%</span>
                          <div className="flex items-center gap-1.5 text-xs text-[#5F4AE3] font-semibold">
                            <span className="bg-indigo-50 p-1 rounded-full"><HiOutlineAcademicCap className="w-3 h-3 text-[#5F4AE3]" /></span>
                            {course.status}
                          </div>
                          <span className="text-xs text-gray-400 font-medium">{course.timeAgo}</span>
                        </div>
                        <div className="overflow-hidden h-2.5 rounded-full bg-gray-100">
                          <div style={{ width: `${course.progress}%` }} className={`h-full rounded-full ${course.color}`}></div>
                        </div>
                      </div>

                      <button
                        onClick={() => handleViewCourse(course.id)}
                        className="w-full md:w-auto px-10 py-3 bg-[#3374D7] text-white rounded-xl font-bold hover:bg-[#2860B5] transition whitespace-nowrap"
                      >
                        View Course
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="text-center text-gray-500 py-6">No courses found matching your criteria.</p>
                )}
              </div>
            </div>

            {/* CERTIFICATES & ADMIN NOTES */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Certificate Card */}
              <div className="bg-white rounded-[1.5rem] border shadow-sm p-6 flex items-start gap-6">
                <div className="w-24 h-24 bg-gray-200 rounded-lg flex-shrink-0"></div>
                <div className="flex-1">
                  <h4 className="font-bold text-gray-800 text-lg leading-tight mb-3">Java Full Stack Development</h4>
                  <p className="text-xs text-gray-400 mb-1">Issued on : {student.certificates[0].issuedOn}</p>
                  <p className="text-xs text-gray-400 mb-4 uppercase tracking-wider">{student.certificates[0].certId}</p>

                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => handleDownloadCertificate(student.certificates[0].certId)}
                      className="px-4 py-2 bg-[#3374D7] text-white text-[10px] font-bold rounded-lg shadow-sm"
                    >
                      Download Certificate
                    </button>
                    <div className="flex items-center gap-1 text-[10px] font-bold text-[#46D381] bg-green-50 px-2 py-1 rounded border border-green-100">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                      Verified
                    </div>
                  </div>
                </div>
              </div>

              {/* Admin Notes */}
              <div className="bg-white rounded-[1.5rem] border shadow-sm p-8 flex flex-col relative overflow-hidden">
                <h3 className="text-xl font-bold mb-6">Admin Notes</h3>
                <ul className="space-y-4 mb-8">
                  {student.adminNotes.map((note, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-sm text-gray-600 font-medium">
                      <div className="w-1.5 h-1.5 rounded-full bg-gray-300"></div>
                      {note}
                    </li>
                  ))}
                </ul>
                <div className="flex gap-4 mt-auto">
                  <button
                    onClick={handleResetProgress}
                    className="flex-1 py-3 bg-[#E0E2FF] text-[#5F4AE3] rounded-xl text-xs font-bold hover:bg-indigo-100 transition"
                  >
                    Reset Progress
                  </button>

                </div>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN (3 cols) */}
          <div className="lg:col-span-3 space-y-8">

            {/* ACTIVITY TIMELINE */}
            <div className="bg-white rounded-3xl border shadow-sm p-8">
              <h3 className="text-xl font-bold mb-6">Activity Timeline</h3>
              <div className="space-y-2">
                <p className="text-lg font-medium text-gray-700">Today at {student.timeline.time}</p>
                <p className="text-sm text-gray-500 mb-8 leading-relaxed">
                  <span className="text-gray-400">Completed Lessons</span> <span className="font-bold text-gray-700">{student.timeline.activity.split('Lessons')[1]}</span>
                </p>
                <button
                  onClick={() => handleDownloadCertificate('ACT-TIMELINE-CERT')}
                  className="w-full py-3.5 bg-[#3374D7] text-white rounded-xl font-bold shadow-blue-100 shadow-lg hover:bg-[#2860B5] transition text-sm"
                >
                  Download Certificate
                </button>
              </div>
            </div>

            {/* SKILLS ACQUIRED */}
            <div className="bg-white rounded-3xl border shadow-sm p-8">
              <h3 className="text-xl font-bold mb-8">Skills Aquired</h3>
              <div className="space-y-6">
                {filteredSkills.length > 0 ? (
                  filteredSkills.map((skill, i) => (
                    <div key={i} className="flex items-center gap-4">
                      {/* Fixed: Everyone gets the checkmark now because they are ACQUIRED skills */}
                      <div className="w-6 h-6 rounded-full border-2 border-indigo-600 bg-indigo-600 flex items-center justify-center transition-all flex-shrink-0">
                        <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                      </div>
                      <span className="text-sm font-bold text-gray-800">{skill}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-400 text-sm">No skills match your search.</p>
                )}
              </div>
            </div>

            {/* PERSONAL INFORMATION */}
            <div className="bg-white rounded-3xl border shadow-sm p-10 relative overflow-hidden">
              <h3 className="text-2xl font-bold mb-10">Personal Information</h3>
              <div className="space-y-8">
                {[
                  { label: "Full Name", value: `${student.firstName} ${student.lastName}` },
                  { label: "Email", value: student.email },
                  { label: "Phone", value: student.phone },
                  { label: "DOB", value: student.dob },
                  { label: "Country", value: student.country },
                  { label: "City", value: student.city },
                  { label: "Education Level", value: student.educationLevel },
                  { label: "Perferred Language", value: student.preferredLanguage }
                ].map((info, idx) => (
                  <div key={idx} className="flex items-start justify-between text-[11px] gap-4 leading-tight">
                    <span className="text-gray-400 font-bold w-1/2 "> {info.label} : </span>
                    <span className="text-gray-700 font-bold w-1/2 text-right"> {info.value} </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
