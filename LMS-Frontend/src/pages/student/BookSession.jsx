import React, { useState, useEffect } from "react";
import { HiOutlineClock, HiOutlineVideoCamera, HiChevronLeft, HiChevronRight, HiOutlineGlobeAlt, HiChevronDown } from "react-icons/hi";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { api } from "../../utils/api";
import logo from "../../assets/home/logo.png";
import heroAvatar from "../../assets/hero-avatar.jpeg";
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';

export default function BookSession() {
    const { tutorId } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const [loadingStatus, setLoadingStatus] = useState(false);

    React.useEffect(() => {
        const verifySubscription = async () => {
            try {
                const res = await api.get("/subscription/status");
                // Allow access if subscribed OR if they have free sessions remaining
                const isSubscribed = res.data?.subscribed;
                const freeSessionsUsed = res.data?.freeSessionsUsed || 0;

                if (!isSubscribed && freeSessionsUsed >= 2) {
                    navigate("/subscription");
                }
            } catch (err) {
                console.error("Security check failed, assuming trial mode for now:", err);
                // For now, don't force redirect on error to allow trial sessions to proceed
            }
        };
        verifySubscription();
    }, [navigate]);

    // Calendar State
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(new Date());
    const [selectedTime, setSelectedTime] = useState(null);
    const [showConfirm, setShowConfirm] = useState(null);
    const [timeSlots, setTimeSlots] = useState([]);

    // Mock data for tutor (or from state)
    const passedTutor = location.state?.tutor;
    const tutor = {
        name: passedTutor?.title || "SteeveJoseph",
        avatar: passedTutor?.image || heroAvatar,
        sessionTitle: passedTutor?.role || "Client check in",
        duration: "30 Min",
        platform: "Zoom",
        company: passedTutor?.company
    };

    // ------------- CALENDAR LOGIC ----------------

    // Generate dates for current view (including some from prev/next months)
    const renderCalendarDays = () => {
        const startDate = startOfWeek(startOfMonth(currentMonth));
        const endDate = endOfWeek(endOfMonth(currentMonth));
        const dateFormat = "d";
        const rows = [];
        let days = [];
        let day = startDate;
        let formattedDate = "";

        while (day <= endDate) {
            for (let i = 0; i < 7; i++) {
                formattedDate = format(day, dateFormat);
                const cloneDay = day;
                const isCurrentMonth = isSameMonth(day, currentMonth);
                const isSelected = isSameDay(day, selectedDate);
                // Placeholder for real availability check
                // In future: const isAvailable = availableDates.includes(format(day, 'yyyy-MM-dd'));
                const isAvailable = isCurrentMonth; // Make current month days appear available

                days.push(
                    <button
                        key={day.toString()}
                        onClick={() => handleDateClick(cloneDay)}
                        className={`
                            h-12 w-12 flex items-center justify-center rounded-full text-sm font-medium transition-all mx-auto
                            ${!isCurrentMonth ? 'text-gray-300' : 'text-gray-700 hover:bg-gray-100'}
                            ${isSelected ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg' : ''}
                            ${isAvailable ? 'text-indigo-600 font-bold border-b-2 border-indigo-600 rounded-none' : ''}
                        `}
                        disabled={!isCurrentMonth}
                    >
                        {formattedDate}
                    </button>
                );
                day = addDays(day, 1);
            }
            rows.push(
                <div className="grid grid-cols-7 text-center gap-1" key={day.toString()}>
                    {days}
                </div>
            );
            days = [];
        }
        return <div className="space-y-1">{rows}</div>;
    };

    const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
    const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

    const handleDateClick = async (day) => {
        setSelectedDate(day);
        setSelectedTime(null);
        setShowConfirm(null);
        await fetchAvailableSlots(day);
    };

    // ------------- BACKEND INTEGRATION ----------------
    const fetchAvailableSlots = async (date) => {
        console.log("Fetching slots for:", date, "Tutor ID:", tutorId);

        try {
            setLoadingStatus(true);

            // Call backend API for available slots
            const res = await api.get(`/sessions/slots?tutorId=${tutorId}&date=${date.toISOString()}`);

            // Handle response structure
            const responseData = res.data.data || res.data;
            const slots = Array.isArray(responseData) ? responseData : [];

            setTimeSlots(slots);
            setLoadingStatus(false);
        } catch (err) {
            console.error("Failed to fetch slots:", err);
            // Fallback to mock data
            setTimeSlots(["10:00am", "11:30am", "2:00pm", "4:30pm", "5:00pm"]);
            setLoadingStatus(false);
        }
    };

    // Initial fetch on mount or month change (optional)
    useEffect(() => {
        fetchAvailableSlots(selectedDate);
    }, []);

    const handleTimeClick = (time) => {
        setSelectedTime(time);
        setShowConfirm(time);
    };

    const handleConfirm = async () => {
        try {
            setLoadingStatus(true);
            const payload = {
                tutorId,
                date: selectedDate.toISOString(),
                time: selectedTime,
                duration: 30,
            };

            // 🚀 REAL BACKEND CALL
            await api.post("/session/create", payload);

            alert(`Session booked successfully for ${selectedDate.toDateString()} at ${selectedTime}`);
            navigate("/student/dashboard");
        } catch (err) {
            console.error("Booking failed:", err);
            alert("Failed to book session. Please try again.");
        } finally {
            setLoadingStatus(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center py-12 px-4">
            {/* Page Title */}
            <h1 className="text-4xl font-bold mb-10 w-full max-w-6xl text-left px-6">Book Your Session</h1>

            {/* Main Container */}
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-6xl flex flex-col md:flex-row overflow-hidden border border-gray-100 min-h-[500px]">

                {/* Left Panel: Tutor Info */}
                <div className="w-full md:w-1/4 border-r border-gray-100 p-8 flex flex-col">
                    <img src={logo} alt="LiveExpert.ai" className="h-8 w-fit mb-12" />

                    <div className="flex flex-col items-start gap-4 mb-8">
                        <img src={tutor.avatar} alt={tutor.name} className="w-20 h-20 rounded-full object-cover shadow-sm" />
                        <h2 className="text-xl font-bold text-gray-800">{tutor.name}</h2>
                        <h3 className="text-2xl font-bold text-gray-900 mt-2">{tutor.sessionTitle}</h3>
                    </div>

                    <div className="space-y-4 text-gray-600 font-medium">
                        <div className="flex items-center gap-3">
                            <HiOutlineClock className="text-2xl" />
                            <span>{tutor.duration}</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <HiOutlineVideoCamera className="text-2xl" />
                            <span>{tutor.platform}</span>
                        </div>
                    </div>

                    {/* Placeholder description lines */}
                    <div className="mt-12 space-y-4 opacity-10">
                        <div className="h-2 w-full bg-blue-600 rounded-full"></div>
                        <div className="h-2 w-5/6 bg-blue-600 rounded-full"></div>
                        <div className="h-2 w-2/3 bg-blue-600 rounded-full"></div>
                        <div className="h-2 w-3/4 bg-blue-600 rounded-full"></div>
                    </div>
                </div>

                {/* Middle Panel: Calendar */}
                <div className="w-full md:w-2/5 border-r border-gray-100 p-8">
                    <h2 className="text-xl font-bold text-gray-900 mb-8">Select a Date & Time</h2>

                    {/* Calendar Header */}
                    <div className="flex items-center justify-center gap-6 mb-8 text-gray-600 font-medium">
                        <button onClick={prevMonth} className="hover:bg-gray-100 p-1 rounded-full transition-colors">
                            <HiChevronLeft size={20} />
                        </button>
                        <span className="text-lg w-32 text-center">
                            {format(currentMonth, "MMMM yyyy")}
                        </span>
                        <button onClick={nextMonth} className="hover:bg-gray-100 p-1 rounded-full transition-colors">
                            <HiChevronRight size={20} />
                        </button>
                    </div>

                    {/* Calendar Grid Header */}
                    <div className="grid grid-cols-7 text-center mb-4">
                        {["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"].map(day => (
                            <div key={day} className="text-xs font-bold text-gray-500 py-2">{day}</div>
                        ))}
                    </div>

                    {/* Calendar Days */}
                    {renderCalendarDays()}

                    {/* Timezone Selector */}
                    <div className="mt-12">
                        <h3 className="text-lg font-bold text-gray-900 mb-4">Time Zone</h3>
                        <div className="flex items-center gap-3 text-gray-700 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors group">
                            <HiOutlineGlobeAlt className="text-2xl text-gray-500" />
                            <div className="flex items-center gap-2 group-hover:text-indigo-600">
                                <span>Eastern Time - US & Canada</span>
                                <HiChevronDown />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Panel: Time Slots */}
                <div className="w-full md:flex-1 p-8 flex flex-col items-center">
                    <h3 className="text-gray-600 font-medium mb-8">
                        {format(selectedDate, "EEEE, MMMM d")}
                    </h3>

                    <div className="w-full max-w-xs space-y-4 overflow-y-auto max-h-[500px] pr-2 custom-scrollbar">
                        {timeSlots.map((time, idx) => (
                            <div key={idx} className="flex gap-2">
                                <button
                                    onClick={() => handleTimeClick(time)}
                                    className={`
                                        flex-1 border-2 py-3 rounded-lg font-bold transition-all
                                        ${selectedTime === time
                                            ? 'border-gray-500 bg-gray-500 text-white'
                                            : 'border-indigo-200 text-indigo-600 hover:border-indigo-600'}
                                    `}
                                >
                                    {time}
                                </button>

                                {showConfirm === time && (
                                    <button
                                        onClick={handleConfirm}
                                        className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-bold animate-fadeIn shadow-md hover:bg-blue-700"
                                    >
                                        Confirm
                                    </button>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        @keyframes fadeIn {
          from { opacity: 0; transform: translateX(10px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: #f1f1f1;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: #d1d1d1;
          border-radius: 10px;
        }
      `}} />
        </div>
    );
}
