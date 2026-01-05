export default function FavouriteTutorCard({ tutor, onRemove, onView }) {
  return (
    <div className="flex items-center justify-between bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition">

      {/* LEFT: Tutor Info */}
      <div className="flex items-center gap-4">
        {/* Avatar */}
        <img
          src={tutor.photo}
          alt={tutor.name}
          className="w-14 h-14 rounded-full object-cover border"
        />

        {/* Details */}
        <div>
          <h3 className="font-semibold text-gray-800">
            {tutor.name}
          </h3>

          <p className="text-sm text-gray-500">
            {tutor.subject} • {tutor.experience} yrs experience
          </p>

          <p className="text-xs text-gray-400">
            ⭐ {tutor.rating} ({tutor.reviews} reviews)
          </p>
        </div>
      </div>

      {/* RIGHT: Actions */}
      <div className="flex items-center gap-3">
        <button
          onClick={onView}
          className="px-4 py-2 text-sm border rounded-lg hover:bg-gray-100 transition"
        >
          View Profile
        </button>

        <button
          onClick={onRemove}
          className="w-9 h-9 flex items-center justify-center rounded-full bg-red-100 text-red-600 hover:bg-red-200 transition"
          title="Remove from favourites"
        >
          ❤️
        </button>
      </div>
    </div>
  );
}
