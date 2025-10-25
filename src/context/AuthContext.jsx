import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext();
const USER_KEY = "limpiezaProUser";
const TOKEN_KEY = "limpiezaProToken";
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4001";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return localStorage.getItem(USER_KEY) || "";
    } catch {
      return "";
    }
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem(USER_KEY, user);
    } else {
      localStorage.removeItem(USER_KEY);
      localStorage.removeItem(TOKEN_KEY);
    }
  }, [user]);

  async function login(email, password) {
    const res = await fetch(`${API_URL}/api/v1/seguridad/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error || "Login failed");
    // Expecting { token, refreshToken, usuario: { nombres, email, rol, id_persona } }
    const nombre = data?.usuario?.nombres || data?.usuario?.email || email;
    localStorage.setItem(TOKEN_KEY, data.token);
    setUser(nombre);
    return data;
  }

  function logout() {
    setUser("");
  }

  const value = { user, login, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
