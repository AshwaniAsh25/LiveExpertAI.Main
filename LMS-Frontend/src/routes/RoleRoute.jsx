import { Navigate } from "react-router-dom";

export default function RoleRoute({ children, allowedRole }) {
  const role = localStorage.getItem("userRole");

  return role === allowedRole ? children : <Navigate to="/dashboard" />;
}
