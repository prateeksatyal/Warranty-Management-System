import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import {
  getCurrentUser,
  loginUser,
  logoutUser,
  registerUser,
} from "../api/auth";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCurrentUser()
      .then((data) => setUser(data.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  async function login(credentials) {
    const data = await loginUser(credentials);
    // Fetch full user profile (including created_at) from /auth/me
    try {
      const meData = await getCurrentUser();
      setUser(meData.user);
      return meData.user;
    } catch {
      setUser(data.user);
      return data.user;
    }
  }

  async function register(details) {
    return registerUser(details);
  }

  async function logout() {
    await logoutUser();
    setUser(null);
  }

  async function refreshUser() {
    const data = await getCurrentUser();
    setUser(data.user);
    return data.user;
  }

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout, refreshUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}
