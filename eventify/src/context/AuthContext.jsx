import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("eventify_session")) || null);

  useEffect(() => {
    if (user) localStorage.setItem("eventify_session", JSON.stringify(user));
    else localStorage.removeItem("eventify_session");
  }, [user]);

  const register = (details) => {
    const users = JSON.parse(localStorage.getItem("eventify_users")) || [];
    if (users.some((item) => item.email.toLowerCase() === details.email.toLowerCase())) return false;
    users.push(details);
    localStorage.setItem("eventify_users", JSON.stringify(users));
    return true;
  };

  const login = (email, password) => {
    const users = JSON.parse(localStorage.getItem("eventify_users")) || [];
    const found = users.find((item) => item.email.toLowerCase() === email.toLowerCase() && item.password === password);
    if (found) {
      setUser({ name: found.name, email: found.email });
      return true;
    }
    if (email === "admin@eventify.com" && password === "admin123") {
      setUser({ name: "Eventify Admin", email, role: "admin" });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);
  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
