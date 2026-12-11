import { createContext, useContext, useState } from "react";
import axios from "axios";
import { API_URL } from "../api";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  async function login(email, password) {
    const response = await axios.get(`${API_URL}/users`, {
      params: { email, password },
    });

    const foundUser = response.data[0];

    if (!foundUser) {
      throw new Error("E-mail ou senha incorretos!");
    }

    setUser(foundUser);
    localStorage.setItem("user", JSON.stringify(foundUser));

    return foundUser;
  }

  function logout() {
    setUser(null);
    localStorage.removeItem("user");
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
