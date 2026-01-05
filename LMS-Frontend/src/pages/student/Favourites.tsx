import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import FavouriteTutorCard from "../../components/FavouriteTutorCard";
import { api } from "../../utils/api";

interface Tutor {
    id: number;
    name: string;
    subject: string;
    experience: number;
    rating: number;
    reviews: number;
    photo: string;
    languages?: string;
    about?: string;
}

export default function Favourites() {
    const navigate = useNavigate();
    // Initialize with fallback/mock data
    const [savedTutors, setSavedTutors] = useState<Tutor[]>([
        {
            id: 1,
            name: "Rahul Verma",
            subject: "Physics",
            experience: 5,
            rating: 4.8,
            reviews: 120,
            photo: "https://i.pravatar.cc/150?img=12",
        },
        {
            id: 2,
            name: "Ananya Sharma",
            subject: "Mathematics",
            experience: 4,
            rating: 4.6,
            reviews: 95,
            photo: "https://i.pravatar.cc/150?img=47",
        },
    ]);

    /* ================= FETCH FAVOURITES (BACKEND READY) ================= */
    useEffect(() => {
        const fetchFavourites = async () => {
            try {
                const res = await api.get("/student/favourites");
                if (res.data && res.data.tutors) {
                    setSavedTutors(res.data.tutors);
                }
            } catch (err) {
                // Fallback to mock data for development
                // already initialized, no specific action needed on error
            }
        };

        fetchFavourites();
    }, []);

    const [selectedTutor, setSelectedTutor] = useState<Tutor | null>(null);

    const handleRemove = async (id: number) => {
        try {
            // 🚀 BACKEND CALL
            await api.delete(`/student/favourites/${id}`);

            // Update local state
            setSavedTutors((prev) => prev.filter((t) => t.id !== id));
            if (selectedTutor?.id === id) setSelectedTutor(null);
        } catch (err) {
            console.error("Failed to remove from favourites:", err);
            // Fallback: still remove from UI for demo purposes if backend fails
            setSavedTutors((prev) => prev.filter((t) => t.id !== id));
            if (selectedTutor?.id === id) setSelectedTutor(null);
        }
    };

    const handleViewProfile = (tutor: Tutor) => {
        setSelectedTutor(tutor);
    };

    const handleBookSession = async (tutorId: number) => {
        try {
            const res = await api.get("/subscription/status");
            if (res.data?.subscribed) {
                navigate(`/book-session/${tutorId}`);
            } else {
                navigate("/subscription");
            }
        } catch (err) {
            console.error("Subscription check failed:", err);
            navigate("/subscription");
        }
    };

    return (
        <div className="bg-white rounded-2xl border shadow-sm p-6 w-full min-h-[70vh] relative">

            {/* HEADER */}
            <div className="mb-8">
                <h2 className="text-xl font-semibold">My Saved Tutors</h2>
                <p className="text-gray-500 text-sm">
                    Tutors you have added to your favourites
                </p>
            </div>

            {/* LIST */}
            <div className="space-y-4">
                {
                    savedTutors.length > 0 ? (
                        savedTutors.map((tutor) => (
                            <FavouriteTutorCard
                                key={tutor.id}
                                tutor={tutor}
                                onRemove={() => handleRemove(tutor.id)}
                                onView={() => handleViewProfile(tutor)}
                            />
                        ))
                    ) : (
                        <div className="text-center py-20 text-gray-500">
                            No saved tutors yet. Start exploring to find the best tutors!
                        </div>
                    )
                }
            </div >

            {/* POPUP MODAL */}
            {
                selectedTutor && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                        <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col relative animate-fadeIn">

                            {/* Close Button */}
                            <button
                                onClick={() => setSelectedTutor(null)}
                                className="absolute top-4 right-4 p-2 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-600 transition z-10"
                            >
                                ✕
                            </button>

                            {/* Scrollable Content */}
                            <div className="overflow-y-auto p-6 space-y-6">

                                {/* Profile Header */}
                                <div className="flex flex-col items-center text-center">
                                    <img
                                        src={selectedTutor.photo || "https://via.placeholder.com/150"}
                                        alt={selectedTutor.name}
                                        className="w-24 h-24 rounded-full list-image-none border-4 border-white shadow-md object-cover mb-4"
                                    />
                                    <h3 className="text-xl font-bold text-gray-800">{selectedTutor.name}</h3>
                                    <p className="text-sm text-indigo-600 font-medium">{selectedTutor.subject || "Tutor"}</p>

                                    <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
                                        <span className="flex items-center gap-1 text-yellow-500">
                                            ⭐ {selectedTutor.rating}
                                        </span>
                                        <span>•</span>
                                        <span>{selectedTutor.reviews} Reviews</span>
                                    </div>
                                </div>

                                {/* Minimal Details */}
                                <div className="space-y-4 text-sm text-gray-600">
                                    <div className="bg-gray-50 p-4 rounded-xl space-y-2">
                                        <div className="flex justify-between">
                                            <span className="font-semibold text-gray-700">Experience</span>
                                            <span>{selectedTutor.experience} Years</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="font-semibold text-gray-700">Languages</span>
                                            <span>{selectedTutor.languages || "English"}</span>
                                        </div>
                                    </div>

                                    <div>
                                        <h4 className="font-semibold text-gray-800 mb-1">About</h4>
                                        <p className="text-gray-500 leading-relaxed">
                                            {selectedTutor.about ||
                                                `Passionate ${selectedTutor.subject} tutor with over ${selectedTutor.experience} years of experience helping students achieve their academic goals. Specialized in personalized learning paths.`}
                                        </p>
                                    </div>
                                </div>


                            </div>

                        </div>
                    </div>
                )
            }
        </div >
    );
}
