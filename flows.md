# LiveExpert.ai User Flows Documentation

This document outlines the core user journeys and functional flows for the three primary roles in the LiveExpert.ai platform: **Admin**, **Student**, and **Tutor**.

---

## 1. Admin Flow (Platform Management)

The Admin manages the ecosystem, verifies experts, and oversees financial operations.

### A. Authentication
- **Entry**: `/admin/login` (Specialized login page) or standard login via `/login`.
- **Logic**: Backend verifies `UserRole.Admin`.
- **Destination**: `/admin/dashboard`.

### B. Core Operations
1.  **Dashboard Overview**: View platform-wide statistics (active users, total revenue, session volume).
2.  **User Management**:
    -   View list of all registered Students and Tutors.
    -   Activate/Deactivate accounts.
    -   Edit user profiles/roles.
3.  **Tutor Verification (KYC)**:
    -   Review submitted qualifications, experience, and ID proofs.
    -   Approve/Reject tutor applications to allow them to go live.
4.  **Financial Oversight**:
    -   **Commission Settings**: Configure the platform's cut from tutor earnings.
    -   **Payouts**: Process earnings transfers to tutors.
    -   **Bookings Monitor**: Audit all sessions and transactions.
5.  **Site Configuration**:
    -   **API Settings**: Manage integration keys (Razorpay, Zoom/Jitsi, etc.).
    -   **Content Management**: Manage blogs, help articles, and FAQ.

---

## 2. Student Flow (Learning Journey)

The Student discovers expertise, pays for sessions, and engages in learning.

### A. Onboarding
1.  **Registration**: `MultiStepRegister.tsx` (Choice: Student).
2.  **Verification**: Email OTP verification (mandatory) and optional WhatsApp verification.
3.  **Login**: Redirects to `/student/dashboard`.

### B. Core Operations
1.  **Finding Expertise**:
    -   **Search**: Browse tutors by name, subject, or rating via `/find-tutors`.
    -   **Profile**: View tutor's bio, ratings, specialties, and price via `/tutor-profile/:id`.
2.  **Booking and Payment**:
    -   Select date and time slot from the `BookingModal`.
    -   **Razorpay Integration**: Purchase credits matching the session price via the secure payment gateway.
    -   **Session Confirmation**: Credits are converted to a booked session automatically.
3.  **Learning**:
    -   **Dashboard**: View upcoming sessions and quick actions.
    -   **Classroom**: Join the live video session (Jitsi) via `/video-session/:sessionId`.
4.  **Wallet Management**: Track credit balance, purchase history, and invoices.

---

## 3. Tutor Flow (Expert Services)

The Tutor shares knowledge, manages their schedule, and earns income.

### A. Onboarding
1.  **Registration**: `MultiStepRegister.tsx` (Choice: Tutor).
2.  **Profile Setup**: `TutorProfileSetup.tsx` (Specialties -> Bio -> Experience -> Certifications).
3.  **Login**: Redirects to `/tutor/dashboard`.

### B. Core Operations
1.  **Session Management**:
    -   Create available slots/sessions for students to book.
    -   Manage upcoming and past bookings.
2.  **Teaching**:
    -   Receive real-time notifications (SignalR) when a student books a session.
    -   Join live video sessions via `/video-session/:sessionId`.
3.  **Earnings**:
    -   Monitor daily/monthly earnings on the dashboard.
    -   Request payouts for completed sessions.
4.  **Course Creation**: Optional flow to build and sell pre-recorded courses.

---

## Technical Integration Summary

-   **Frontend**: React + Vite (Port 5174).
-   **Backend**: .NET API (Port 5128).
-   **Real-time**: SignalR for notifications and session updates.
-   **Payments**: Razorpay Integrated Flow (Credits -> Booking).
-   **Video**: Jitsi Meet Iframe integration for low-latency collaboration.
