import { Navigate } from "react-router-dom";
import { getRole } from "../utils/auth";

const ProtectedRoute = ({ allowedRoles, children }) => {
  const role = getRole();

  // If not logged in
  if (!role) {
    return <Navigate to="/login" replace />;
  }

  // If role not allowed
  if (!allowedRoles.includes(role)) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default ProtectedRoute;
