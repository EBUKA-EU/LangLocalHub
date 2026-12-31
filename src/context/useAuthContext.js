import { createContext, useContext } from "react";

export const AuthContext = createContext();

// Gives components the session, the user's role, and the login and logout actions
export const useAuthContext = () => useContext(AuthContext);
