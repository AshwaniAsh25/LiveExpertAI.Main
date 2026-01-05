import { useEffect, useState } from "react";

export function useTutors() {
  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 🔁 BACKEND WILL COME HERE
    // GET /api/tutors

    setTimeout(() => {
      setTutors([
        {
          id: 1,
          name: "Shyam Prasad",
          expertise: "SAP Basis HANA BTP Expert",
          rating: 5,
          reviews: 1,
          sessions: 5,
          lessons: 71,
          languages: ["English"],
          image: "/avatar.png"
        }
      ]);
      setLoading(false);
    }, 800);
  }, []);

  return { tutors, loading };
}
