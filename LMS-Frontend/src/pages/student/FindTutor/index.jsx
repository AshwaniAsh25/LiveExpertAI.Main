import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Filters from "./Filters";
import TutorList from "./TutorList";
import Footer from "../../../components/Footer";
import FindTutorNavbar from "./FindTutorNavbar";

export default function FindTutor() {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = useState({
    sessionType: "all",
    subjectGroup: "",
    level: "",
    tutorLocation: "",
    keyword: "",
    sortBy: "",
    language: "",
    priceRange: "",
  });

  // 🔍 NAVBAR SEARCH
  const [searchValue, setSearchValue] = useState("");
  const [currency, setCurrency] = useState("INR");


  // Sync navbar search → filters
  useEffect(() => {
    setFilters(prev => ({ ...prev, keyword: searchValue }));
  }, [searchValue]);

  // Sync URL search param → searchValue
  useEffect(() => {
    const query = searchParams.get("search");
    if (query) {
      setSearchValue(query);
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-white flex flex-col pt-16">

      <FindTutorNavbar
        searchValue={searchValue}
        setSearchValue={setSearchValue}
        currency={currency}
        setCurrency={setCurrency}
      />

      {/* MAIN CONTENT */}
      <div className="flex-grow px-6 lg:px-20 pt-10">

        <div className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900">Discover a skilled online tutor for your studies</h1>
          <p className="text-gray-600 mt-2 max-w-3xl">
            Master your studies with personalized online tutoring from expert educators.
            Our skilled tutors are here to help you build strong foundations and achieve your academic goals.
          </p>
        </div>

        <div className="space-y-12 mb-20">
          <Filters filters={filters} setFilters={setFilters} />
          <TutorList filters={filters} currency={currency} />
        </div>

      </div>

      <Footer />

    </div>
  );
}
