// Protected Route — redirects if user is not logged in (covers: Protected routing)

import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children }) {
  // Simple auth check — stored in localStorage
  const isLoggedIn = localStorage.getItem("vms_user") === "admin";

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
