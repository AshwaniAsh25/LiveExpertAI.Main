import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../../utils/api";
import StudentSubscriptionPopup from "./StudentSubscriptionPopup";

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [showSubscriptionPopup, setShowSubscriptionPopup] = useState(false);

  useEffect(() => {
    // Show popup after 5 seconds on dashboard load, but only once per session/login
    const hasShown = sessionStorage.getItem("student_sub_popup_shown");

    if (!hasShown) {
      const timer = setTimeout(() => {
        setShowSubscriptionPopup(true);
        sessionStorage.setItem("student_sub_popup_shown", "true");
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, []);

  const [sessions, setSessions] = useState([
    { id: 1, title: "React Native", tutor: "Steeve Joseph", time: "10:00 AM - 11:30 AM", status: "LIVE", meetLink: "https://meet.google.com/abc-def-ghi" },
    { id: 2, title: "Advanced Python", tutor: "Sara Smith", time: "2:00 PM - 3:00 PM", status: "UPCOMING" }
  ]);
  const [notifications, setNotifications] = useState([]);

  /* ================= BACKEND STATES ================= */
  const [error, setError] = useState(null);

  // Dashboard summary (API: GET /student/dashboard/summary)
  const [stats, setStats] = useState({
    enrolledCourses: 4,
    completedCourses: 1,
    upcomingSessions: 2,
    walletBalance: 450.00,
  });

  // Recent courses (API: GET /student/courses/recent)
  const [recentCourses, setRecentCourses] = useState([
    { id: 101, title: "Advanced React Patterns", progress: 75 },
    { id: 102, title: "Node.js Microservices", progress: 30 }
  ]);

  /* ================= FETCH DATA ================= */
  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [summaryRes, sessionsRes] = await Promise.all([
          api.get("/student/dashboard-summary"),
          api.get("/student/upcoming-sessions")
        ]);

        // Handle dashboard summary response
        if (summaryRes.data) {
          // Backend returns data in result.data or result.data.data
          const summaryData = summaryRes.data.data || summaryRes.data;

          if (summaryData.stats) {
            setStats({
              enrolledCourses: summaryData.stats.enrolledCourses || 0,
              completedCourses: summaryData.stats.completedCourses || 0,
              upcomingSessions: summaryData.stats.upcomingSessions || 0,
              walletBalance: summaryData.stats.walletBalance || 0,
            });
          }

          if (summaryData.recentCourses) {
            setRecentCourses(summaryData.recentCourses);
          }

          if (summaryData.notifications) {
            setNotifications(summaryData.notifications);
          }
        }

        // Handle upcoming sessions response
        if (sessionsRes.data) {
          const sessionsData = sessionsRes.data.data || sessionsRes.data;
          if (sessionsData.sessions) {
            setSessions(sessionsData.sessions);
          }
        }

        setError(null);
      } catch (err) {
        console.log("Using mock data for student dashboard (backend unavailable):", err);
        setError(null);
      }
    };

    fetchDashboardData();
  }, []);

  if (error) {
    return (
      <div className="p-8 text-red-600 text-sm">
        {error}
      </div>
    );
  }

  /* ================= UI ================= */
  return (
    <>
      {showSubscriptionPopup && (
        <StudentSubscriptionPopup onClose={() => setShowSubscriptionPopup(false)} />
      )}
      <div className="border rounded-2xl bg-white shadow-sm p-8">

        {/* HEADER */}
        <header className="mb-8">
          <h1 className="text-2xl font-bold">
            Welcome , Student! 👋
          </h1>
          <p className="text-sm text-gray-600">
            Track your learning journey and continue making progress
          </p>
        </header>

        {notifications.length > 0 && (
          <div className="mb-6 p-4 rounded-lg bg-indigo-50 border border-indigo-200">
            <h4 className="font-semibold text-sm mb-2">Notifications</h4>
            <ul className="text-sm text-gray-700 space-y-1">
              {notifications.map((note, i) => (
                <li key={i}>• {note}</li>
              ))}
            </ul>
          </div>
        )}

        {/* STATS */}
        <section className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Enrolled Courses"
            value={stats.enrolledCourses}
            color="bg-blue-600"
          />
          <StatCard
            title="Completed"
            value={stats.completedCourses}
            color="bg-green-600"
          />
          <StatCard
            title="Upcoming Sessions"
            value={stats.upcomingSessions}
            color="bg-orange-600"
          />
        </section>

        {/* CONTENT */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* RECENT COURSES */}
          <div className="p-6 border rounded bg-white shadow-sm">
            <h3 className="font-semibold mb-4">Recent Courses</h3>

            {recentCourses.length === 0 ? (
              <p className="text-sm text-gray-500">
                No recent courses found.
              </p>
            ) : (
              <div className="space-y-3">
                {recentCourses.map((course) => (
                  <div
                    key={course.id}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded"
                  >
                    <span className="text-sm">{course.title}</span>
                    <span className="text-xs text-gray-500">
                      {course.progress}% Complete
                    </span>
                  </div>
                ))}
              </div>
            )}

            <Link
              to="/student/courses"
              className="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded text-sm"
            >
              View All Courses
            </Link>
          </div>

          {/* UPCOMING SESSIONS */}
          <div className="p-6 border rounded bg-white shadow-sm">
            <h3 className="font-semibold mb-4">Upcoming Sessions</h3>

            {sessions.length === 0 ? (
              <p className="text-sm text-gray-500">No sessions scheduled</p>
            ) : (
              <div className="space-y-4">
                {sessions.map((session) => (
                  <div
                    key={session.id}
                    className="flex items-center justify-between p-4 rounded-lg border bg-gray-50"
                  >
                    <div>
                      <p className="font-medium">{session.title}</p>
                      <p className="text-xs text-gray-500">
                        Tutor: {session.tutor} · {session.time}
                      </p>

                      <span
                        className={`inline-block mt-1 px-2 py-0.5 text-xs rounded-full
                ${session.status === "LIVE"
                            ? "bg-red-100 text-red-600"
                            : "bg-blue-100 text-blue-600"
                          }`}
                      >
                        {session.status}
                      </span>
                    </div>

                    {session.status === "LIVE" && (
                      <a
                        href={session.meetLink}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 text-sm bg-green-600 text-white rounded-md hover:bg-green-700"
                      >
                        Join
                      </a>
                    )}
                  </div>
                ))}
              </div>
            )}

            <button
              className="inline-block mt-4 px-4 py-2 bg-gray-200 text-gray-700 rounded text-sm"
              onClick={() => navigate("/student/bookings")}
            >
              Reschedule Session
            </button>
          </div>

        </section>
      </div>
    </>
  );
}

/* ================= REUSABLE COMPONENT ================= */
function StatCard({ title, value, color }) {
  const progress = Math.min(value * 25, 100);

  return (
    <div className="p-6 border rounded bg-white shadow-sm">
      <h3 className="text-sm text-gray-600">{title}</h3>
      <p className="text-3xl font-bold mt-2">{value}</p>
      <div className="h-2 bg-gray-200 rounded-full mt-4 overflow-hidden">
        <div
          className={`h-full ${color}`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
