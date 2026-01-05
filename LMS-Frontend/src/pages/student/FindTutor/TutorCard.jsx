import { useNavigate, Link } from "react-router-dom";
import { api } from "../../../utils/api";

export default function TutorCard({ tutor, currency }) {
  const navigate = useNavigate();
  const currencyRates = {
    INR: 1,
    USD: 0.012, // example rate
    EUR: 0.011,
  };

  const symbols = {
    INR: "₹",
    USD: "$",
    EUR: "€",
  };


  function convertPrice(price, currency) {
    return Math.round(price * currencyRates[currency]);
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col md:flex-row justify-between gap-6">

      {/* LEFT SECTION */}
      <div className="flex gap-4">

        {/* AVATAR */}
        <img
          src={tutor.image || "https://via.placeholder.com/80"}
          alt={tutor.name}
          className="w-16 h-16 rounded-lg object-cover"
        />

        {/* DETAILS */}
        <div className="space-y-6">
          <Link to={`/tutor-profile/${tutor.id || 1}`}>
            <h3 className="text-lg font-semibold underline hover:text-blue-600 transition-colors">
              {tutor.name}
            </h3>
          </Link>

          <p className="text-sm text-gray-600">
            {tutor.title}
          </p>

          {/* STATS */}
          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-700 mt-3">

            {/* RATING */}
            <div className="flex items-center gap-2">
              ⭐
              <span className="font-medium">
                {tutor.rating}/5.0
              </span>
              <span className="text-gray-500">
                ({tutor.reviews} review{tutor.reviews > 1 ? "s" : ""})
              </span>
            </div>

            {/* SESSIONS */}
            <div className="flex items-center gap-2">
              👥
              <span>{tutor.sessions} Booked Sessions</span>
            </div>
          </div>

          {/* LESSONS + LANGUAGES */}
          <div className="flex flex-wrap items-center gap-6 text-sm text-gray-700 mt-2">
            <div className="flex items-center gap-2">
              📋
              <span>{tutor.lessons} Lessons</span>
            </div>

            <div className="flex items-center gap-2">
              💬
              <span>Languages I Know</span>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="flex flex-col justify-between items-end gap-4">

        {/* PRICE */}
        <div className="text-lg font-semibold">
          {currency === "INR" && "₹"}
          {currency === "USD" && "$"}
          {currency === "EUR" && "€"}
          {convertPrice(tutor.price, currency)}
        </div>


        {/* CTA */}
        <button
          onClick={async () => {
            try {
              const res = await api.get("/subscription/status");
              if (res.data?.subscribed) {
                navigate(`/book-session/${tutor.id || 1}`);
              } else {
                navigate("/subscription");
              }
            } catch (err) {
              console.error("Subscription check failed:", err);
              navigate("/subscription");
            }
          }}
          className="bg-[#4F46A5] hover:bg-[#4338CA] text-white px-6 py-3 rounded-lg text-sm font-medium transition"
        >
          Book a Session
        </button>
      </div>

    </div>
  );
}
