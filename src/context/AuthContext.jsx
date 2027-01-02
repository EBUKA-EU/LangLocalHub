import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { endServerSession, setSessionExpiredHandler } from "../api/apiClient";
import { AuthContext } from "./useAuthContext";
import { useInactivityTimeout } from "./useInactivityTimeout";

// sessionStorage survives a refresh and is cleared when the tab closes
const STORAGE_KEY = "langlocalhub.session";

function loadSession() {
  try {
    return JSON.parse(sessionStorage.getItem(STORAGE_KEY));
  } catch {
    return null; // Storage is blocked or its content is damaged
  }
}

function saveSession(session) {
  try {
    if (session) sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    else sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    // Storage is blocked: the session still works until the page is refreshed
  }
}

// Holds the logged-in session and the data fetched during it
export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();
  const [session, setSession] = useState(loadSession);
  // Why the user was logged out, shown on the login page
  const [logoutNotice, setLogoutNotice] = useState(null);
  const [queryClient, setQueryClient] = useState(() => new QueryClient());

  const token = session?.token ?? null;

  const changeSession = (newSession, notice = null) => {
    saveSession(newSession);
    setSession(newSession);
    setLogoutNotice(notice);
    // Each session gets its own cache, so one user's data never reaches the next
    queryClient.clear();
    setQueryClient(new QueryClient());
  };

  const login = ({ token, role, user }) => changeSession({ token, role, user });

  const leaveSession = (notice) => {
    changeSession(null, notice);
    navigate("/login", { replace: true });
  };

  const logout = (notice) => {
    if (token) endServerSession(token);
    leaveSession(notice);
  };

  useEffect(() => {
    setSessionExpiredHandler((rejectedToken) => {
      // Ignore late replies that belong to an earlier session
      if (rejectedToken === token) {
        // The backend already refuses this token, so it needs no logout request
        leaveSession("Your session has expired. Please log in again.");
      }
    });
    return () => setSessionExpiredHandler(null);
  });

  useInactivityTimeout(session, () =>
    logout("You were logged out because you were inactive."),
  );

  return (
    <AuthContext.Provider
      value={{
        token,
        user: session?.user ?? null,
        isAuthenticated: !!token,
        // Only decides what is shown; the backend checks the role on every request
        isAdmin: session?.role === "admin",
        logoutNotice,
        login,
        logout,
      }}
    >
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </AuthContext.Provider>
  );
};
