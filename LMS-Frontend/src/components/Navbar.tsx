import { useLocation } from "react-router-dom";
import HomeNavbar from "./HomeNavbar";
import CoursesNavbar from "./CoursesNavbar";

export default function PublicNavbar() {
  const location = useLocation();

  // Check if we are on Available Courses page
  const isAvailableCoursesPage = location.pathname === "/available-courses";

  // Render the appropriate navbar based on the current route
  if (isAvailableCoursesPage) {
    return <CoursesNavbar />;
  }

  return <HomeNavbar />;
}
