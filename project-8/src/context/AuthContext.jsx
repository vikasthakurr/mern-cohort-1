/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage.js";
import { users } from "../data/seed.js";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useLocalStorage("medibook:user", null);

  function login(email, password) {
    const found = users.find(
      (u) => u.email === email && u.password === password,
    );
    if (found) {
      setCurrentUser(found);
      return true;
    }
    return false;
  }

  function logout() {
    setCurrentUser(null);
  }
  const value = {
    currentUser,
    role: currentUser ? currentUser.role : null,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error(
      "useauth does not have info because it has towrapped inside Provider",
    );
  }
  return context;
}
