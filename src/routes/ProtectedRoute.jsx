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

// Route guard for protecting admin routes
import { Navigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  // Get authentication status from context
  const { isAuthenticated } = useAuthContext();
  // If authenticated, render children (protected content); otherwise, redirect to login
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}
