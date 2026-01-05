export default function CourseCard({ title, instructor }) {
  return (
    <div className="p-5 bg-white shadow rounded-lg hover:shadow-lg transition">
      <h2 className="text-lg font-bold">{title}</h2>
      <p className="text-sm text-gray-600">Instructor: {instructor}</p>

      <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded">
        View Course
      </button>
    </div>
  );
}
