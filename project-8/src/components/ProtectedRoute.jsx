import { Navigate } from "react-router";
import { useAuth } from "../context/AuthContext";

export default function ProtectedRoute({ allow, children }) {
  const { currentUser, role } = useAuth();
  if (!currentUser) {
    return <Navigate to="/login" replace />;
  }
  if (allow && !allow.includes(role)) {
    return <Navigate to="/no-access" replace />;
  }

  return children;
}
