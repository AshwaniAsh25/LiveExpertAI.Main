import DashboardLayout from "../layout/PublicLayout";

export default function Courses() {

  const enrolledCourses = [
    { title: "Python Basics", progress: 90, status: "Completed", color: "bg-green-500" },
    { title: "React for Beginners", progress: 45, status: "In Progress", color: "bg-yellow-500" },
    { title: "Machine Learning Intro", progress: 10, status: "Not Started", color: "bg-gray-400" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-10 p-6">
        
        {/* Page Title */}
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Your Courses</h1>
          <p className="text-gray-500">View your progress and continue learning.</p>
        </div>

        {/* Course Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {enrolledCourses.map((course, i) => (
            <div key={i} className="bg-white rounded-xl shadow-md p-6 border hover:shadow-lg transition">
              <h2 className="text-xl font-bold text-gray-800">{course.title}</h2>
              <p className="text-sm text-gray-500 mb-3">{course.status}</p>

              {/* Progress Bar */}
              <div className="h-2 bg-gray-200 rounded-full mb-4">
                <div
                  className={`h-full rounded-full ${course.color}`}
                  style={{ width: `${course.progress}%` }}
                ></div>
              </div>

              <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
                Continue
              </button>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
