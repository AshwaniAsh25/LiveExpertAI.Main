import DashboardLayout from "../layout/TutorDashboardLayout";
import { useAuth } from "../context/AuthContext.jsx";

export default function Dashboard() {
  const { user } = useAuth();
  return (
    <DashboardLayout>
      <div className="space-y-10">
        {/* Heading */}
        <div className="space-y-1">
          <h1 className="text-2xl font-bold">
  Welcome , {user?.name || "Student"} 👋
</h1>

          <p className="text-gray-500">
            Track your learning journey and continue making progress.
          </p>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { label: "Enrolled Courses", value: 4, bar: "bg-blue-500" },
            { label: "Completed", value: 2, bar: "bg-green-500" },
            { label: "Upcoming Sessions", value: 1, bar: "bg-orange-500" },
          ].map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md p-6 border hover:shadow-lg transition"
            >
              <p className="text-sm text-gray-500">{stat.label}</p>
              <p className="text-3xl font-extrabold mt-3">{stat.value}</p>

              <div className="h-2 bg-gray-200 rounded-full mt-4">
                <div
                  className={`h-full rounded-full ${stat.bar}`}
                  style={{ width: `${stat.value * 25}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl shadow-md p-6 border">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Recent Activity
          </h2>

          <div className="space-y-4 text-gray-700">
            <div className="flex items-center gap-3">
              <span className="text-blue-500 text-xl">📘</span>
              Completed: <strong>Python Basics</strong>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-green-500 text-xl">🎥</span>
              Joined: <strong>React Live Class</strong>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-yellow-500 text-xl">⭐</span>
              Rated Tutor: <strong>John Doe</strong> (5 stars)
            </div>
          </div>
        </div>

        {/* Recommended Courses */}
        <section>
          <h2 className="text-2xl font-semibold text-gray-900 mb-5">
            Recommended Courses
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Advanced React",
                level: "Intermediate",
                color: "bg-blue-100",
              },
              {
                title: "Machine Learning",
                level: "Expert",
                color: "bg-green-100",
              },
              {
                title: "UI/UX Foundations",
                level: "Beginner",
                color: "bg-purple-100",
              },
            ].map((course, index) => (
              <div
                key={index}
                className={`p-6 rounded-xl shadow-md border hover:shadow-xl transition cursor-pointer ${course.color}`}
              >
                <h3 className="font-bold text-lg text-gray-900">
                  {course.title}
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  {course.level}
                </p>
                <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
                  Start Now
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </DashboardLayout>
  );
}
