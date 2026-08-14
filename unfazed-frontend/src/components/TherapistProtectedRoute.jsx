import { Navigate } from "react-router-dom";

function TherapistProtectedRoute({ children }) {

  const token = localStorage.getItem("therapistToken");

  if (!token) {
    return <Navigate to="/therapist-login" replace />;
  }

  return children;
}

export default TherapistProtectedRoute;