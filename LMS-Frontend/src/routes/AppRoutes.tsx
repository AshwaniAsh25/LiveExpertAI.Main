import React from "react";
import { Routes, Route } from "react-router-dom";
import LandingLayout from "@/layout/LandingLayout";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Landing from "@/pages/Landing";
import Login from "@/pages/auth/Login";
import Register from "@/pages/auth/Register";
import MultiStepRegister from "@/pages/auth/MultiStepRegister";
import ForgotPassword from "@/pages/auth/ForgotPassword";
import ResetPassword from "@/pages/auth/ResetPassword";
import StudentRegister from "@/pages/auth/StudentRegister";
import TutorRegister from "@/pages/auth/TutorRegister";
import StudentDashboard from "@/pages/student/Dashboard";
import StudentBookings from "@/pages/student/Bookings";
import StudentCredits from "@/pages/student/Credits";
import StudentCourses from "@/pages/student/Courses";
import StudentFavourites from "@/pages/student/Favourites";
import StudentInvoices from "@/pages/student/Invoices";
import TutorDashboard from "@/pages/tutor/Dashboard";
import TutorBookings from "@/pages/tutor/Bookings";
import TutorPayouts from "@/pages/tutor/Payouts";
import TutorCourses from "@/pages/tutor/Courses";
import CreateCourse from "@/pages/tutor/CreateCourse";
import CreateSession from "@/pages/tutor/CreateSession";
import CreateQuiz from "@/pages/tutor/CreateQuiz";
import TutorProfileSetup from "@/pages/tutor/ProfileSetup";
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminCommissionSettings from "@/pages/admin/financials/AdminCommissionSettings";
import AdminUserManagement from "@/pages/admin/UserManagement";
import AdminAPISettings from "@/pages/admin/APISettings";
import AdminBookings from "@/pages/admin/Bookings";
import AdminVerification from "@/pages/admin/Verification";
import TutorSessions from "@/pages/tutor/Sessions";
import Messages from "@/pages/common/Messages";
import Notifications from "@/pages/common/Notifications";
import CourseDetails from "@/pages/common/CourseDetails";
import Disputes from "@/pages/common/Disputes";
import Settings from "@/pages/common/Settings";
import VideoSession from "@/pages/common/VideoSession";
import FindTutor from "@/pages/student/FindTutor";
import TutorProfile from "@/pages/student/TutorProfile";
import ScrollToTop from "@/components/ScrollToTop";

export default function AppRoutes() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<LandingLayout />}>
          <Route path="/" element={<Landing />} />
          <Route path="/find-tutors" element={<FindTutor />} />
          <Route path="/tutor-profile/:id" element={<TutorProfile />} />
        </Route>

        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route path="/register" element={<Register />} />
        <Route path="/register/complete" element={<MultiStepRegister />} />
        <Route path="/register/student-details" element={<StudentRegister />} />
        <Route path="/register/tutor-details" element={<TutorRegister />} />

        {/* Dashboards */}
        <Route element={<DashboardLayout role="student" />}>
          <Route path="/student/dashboard" element={<StudentDashboard />} />
          <Route path="/student/messages" element={<Messages />} />
          <Route path="/student/bookings" element={<StudentBookings />} />
          <Route path="/student/credits" element={<StudentCredits />} />
          <Route path="/student/courses" element={<StudentCourses />} />
          <Route path="/student/favourites" element={<StudentFavourites />} />
          <Route path="/student/invoices" element={<StudentInvoices />} />
          <Route path="/student/settings" element={<Settings />} />
        </Route>

        <Route element={<DashboardLayout role="tutor" />}>
          <Route path="/tutor/dashboard" element={<TutorDashboard />} />
          <Route path="/tutor/profile-setup" element={<TutorProfileSetup />} />
          <Route path="/tutor/messages" element={<Messages />} />
          <Route path="/tutor/bookings" element={<TutorBookings />} />
          <Route path="/tutor/payouts" element={<TutorPayouts />} />
          <Route path="/tutor/courses" element={<TutorCourses />} />
          <Route path="/tutor/courses/create" element={<CreateCourse />} />
          <Route path="/tutor/sessions/create" element={<CreateSession />} />
          <Route path="/tutor/quizzes/create" element={<CreateQuiz />} />
          <Route path="/tutor/sessions" element={<TutorSessions />} />
          <Route path="/tutor/settings" element={<Settings />} />
        </Route>

        <Route element={<DashboardLayout role="admin" />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/commission" element={<AdminCommissionSettings />} />
          <Route path="/admin/users" element={<AdminUserManagement />} />
          <Route path="/admin/api-settings" element={<AdminAPISettings />} />
          <Route path="/admin/bookings" element={<AdminBookings />} />
          <Route path="/admin/verification" element={<AdminVerification />} />
          <Route path="/admin/settings" element={<Settings />} />
        </Route>






        <Route path="/video-session/:sessionId" element={<VideoSession />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/courses/:courseId" element={<CourseDetails />} />
        <Route path="/disputes" element={<Disputes />} />

        <Route path="*" element={<Landing />} />
      </Routes>
    </>
  );
}






