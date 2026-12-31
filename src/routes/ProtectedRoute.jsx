// import { Navigate, Outlet, useOutletContext } from "react-router-dom";
// import { useAuthContext } from "../context/AuthContext";

// const ProtectedRoute = () => {
//   const { isAuthenticated } = useAuthContext(); // Get authentication status from context
//   const { customers, isLoading, error } = useOutletContext();

//   // If the user is authenticated, render child routes via Outlet, otherwise redirect to login
//   return isAuthenticated ? (
//     <Outlet />
//   ) : (
//     <Navigate to="/login" replace />
//   );
// };

// export default ProtectedRoute;

// Route guard: requires a login, and an admin account when adminOnly is set
import { Navigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { isAuthenticated, isAdmin } = useAuthContext();

  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (adminOnly && !isAdmin) {
    return <Navigate to="/admin/interpreters" replace />;
  }
  return children;
}
