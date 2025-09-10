import React, { createContext, useContext, useEffect, useState } from "react";
import api from "../api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      // Skip /profile check since endpoint doesn't exist
      // Rely on cookie and initial state; user will be null if no valid session
      setLoading(false);
    };
    checkAuth();
  }, []);

  const login = async (email, password) => {
    console.log("AuthContext login attempt - Email:", email);
    const { data } = await api.post("/auth/login", { email, password }, { withCredentials: true });
    console.log("AuthContext login response:", data);
    setUser(data.user); // Set user from login response
    return data;
  };

  const register = async (name, email, password) => {
    const { data } = await api.post("/auth/register", { name, email, password }, { withCredentials: true });
    setUser(data.user);
    return data;
  };

  const logout = async () => {
    try {
      await api.post("/auth/logout", {}, { withCredentials: true });
    } catch (err) {
      console.warn("Logout endpoint not found, forcing client logout");
    }
    setUser(null);
    document.cookie = "token=; Max-Age=0; path=/; domain=localhost"; // Clear cookie
  };

  const refresh = (newUser) => {
    setUser(newUser);
  };

  console.log("Current user in AuthProvider:", user); // Debug
  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, refresh }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
export default AuthContext;