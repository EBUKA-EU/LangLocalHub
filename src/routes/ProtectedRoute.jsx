// Route guard: requires a login, and an admin account when adminOnly is set
import { Navigate } from "react-router-dom";
import { useAuthContext } from "../context/useAuthContext";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { isAuthenticated, isAdmin } = useAuthContext();

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (adminOnly && !isAdmin) {
    return <Navigate to="/admin/interpreters" replace />;
  }
  return children;
}
