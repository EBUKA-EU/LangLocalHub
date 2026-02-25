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

import { Navigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

export default function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuthContext();
  return isAuthenticated ? children : <Navigate to="/login" replace />;
}
