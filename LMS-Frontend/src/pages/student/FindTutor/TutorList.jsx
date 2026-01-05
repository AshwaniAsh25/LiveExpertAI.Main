import { useState, useEffect } from "react";
import TutorCard from "./TutorCard";
import { api } from "../../../utils/api";

const MOCK_TUTORS = [
  {
    id: 1,
    name: "Shyam Prasad",
    title: "SAP Basis HANA BTP Expert",
    rating: 5,
    reviews: 1,
    sessions: 5,
    lessons: 71,
    subjectGroup: "computer",
    level: "school",
    price: 500,
    language: "english",
    sessionType: "private",
  },
  {
    id: 2,
    name: "Ananya Sharma",
    title: "Online Maths Tutor",
    rating: 4.8,
    reviews: 12,
    sessions: 20,
    lessons: 120,
    subjectGroup: "maths",
    level: "school",
    price: 300,
    language: "english",
    sessionType: "group",
  },
  {
    id: 3,
    name: "Rahul Verma",
    title: "Physics & Science Expert",
    rating: 4.9,
    reviews: 8,
    sessions: 15,
    lessons: 90,
    subjectGroup: "science",
    level: "college",
    price: 800,
    language: "english",
    sessionType: "private",
  },
];

export default function TutorList({ filters, currency }) {
  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 🚀 SIMULATE BACKEND FETCH
    // Once backend is ready: api.get('/public/tutors').then(res => setTutors(res.data));
    setLoading(true);
    setTimeout(() => {
      setTutors(MOCK_TUTORS);
      setLoading(false);
    }, 500);
  }, []);

  const filteredTutors = tutors.filter(tutor => {
    if (filters.sessionType !== "all" && tutor.sessionType !== filters.sessionType) return false;
    if (filters.subjectGroup && tutor.subjectGroup !== filters.subjectGroup) return false;
    if (filters.level && tutor.level !== filters.level) return false;
    if (filters.language && tutor.language !== filters.language) return false;

    if (
      filters.keyword &&
      !tutor.name.toLowerCase().includes(filters.keyword.toLowerCase()) &&
      !tutor.title.toLowerCase().includes(filters.keyword.toLowerCase())
    ) return false;

    // Price Range Filter
    if (filters.priceRange) {
      const price = tutor.price;
      if (filters.priceRange === "0-500" && (price < 0 || price > 500)) return false;
      if (filters.priceRange === "500-1000" && (price < 500 || price > 1000)) return false;
      if (filters.priceRange === "1000-2000" && (price < 1000 || price > 2000)) return false;
      if (filters.priceRange === "2000-5000" && (price < 2000 || price > 5000)) return false;
      if (filters.priceRange === "5000+" && price < 5000) return false;
    }

    return true;
  });

  return (
    <div className="space-y-8">
      {loading ? (
        <p className="text-center text-gray-500 py-10">Loading tutors...</p>
      ) : filteredTutors.length === 0 ? (
        <p className="text-center text-gray-500">No tutors found</p>
      ) : (
        filteredTutors.map(tutor => (
          <TutorCard
            key={tutor.id}
            tutor={tutor}
            currency={currency}
          />
        ))
      )}
    </div>
  );
}
