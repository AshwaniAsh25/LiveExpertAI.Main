import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function PublicLayout() {
  const location = useLocation();

  const hiddenRoutes = ["/login", "/register/student", "/register/tutor"];

  return (
    <div>
      {!hiddenRoutes.includes(location.pathname) && <Navbar />}
      <Outlet />
    </div>
  );
}



