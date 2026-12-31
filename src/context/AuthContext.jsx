import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { setSessionExpiredHandler } from "../api/apiClient";

const AuthContext = createContext();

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
  const [sessionExpired, setSessionExpired] = useState(false);
  const [queryClient, setQueryClient] = useState(() => new QueryClient());

  const token = session?.token ?? null;

  const changeSession = (newSession, { expired = false } = {}) => {
    saveSession(newSession);
    setSession(newSession);
    setSessionExpired(expired);
    // Each session gets its own cache, so one user's data never reaches the next
    queryClient.clear();
    setQueryClient(new QueryClient());
  };

  const login = ({ token, role, user }) => changeSession({ token, role, user });

  const logout = (options) => {
    changeSession(null, options);
    navigate("/login", { replace: true });
  };

  useEffect(() => {
    setSessionExpiredHandler((rejectedToken) => {
      // Ignore late replies that belong to an earlier session
      if (rejectedToken === token) logout({ expired: true });
    });
    return () => setSessionExpiredHandler(null);
  });

  return (
    <AuthContext.Provider
      value={{
        token,
        user: session?.user ?? null,
        isAuthenticated: !!token,
        // Only decides what is shown; the backend checks the role on every request
        isAdmin: session?.role === "admin",
        sessionExpired,
        login,
        logout,
      }}
    >
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => useContext(AuthContext);
