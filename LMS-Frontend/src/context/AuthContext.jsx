import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // 🛠️ DEV MODE TOGGLE: Set to true only if you want to skip the login page entirely.
  const DEV_MODE = false;
  const [user, setUser] = useState(() => {
    // If user explicitly logged out in this session, don't auto-login even in DEV_MODE
    if (DEV_MODE && !sessionStorage.getItem("explicit_logout")) {
      return { role: "student", firstName: "Dev", lastName: "User", email: "dev@test.com" };
    }
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = (userData, token) => {
    sessionStorage.removeItem("explicit_logout"); // Clear logout flag on login
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
    if (token) {
      localStorage.setItem("token", token);
    }
  };

  const logout = () => {
    sessionStorage.setItem("explicit_logout", "true");
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  const switchRole = (newRole) => {
    if (user) {
      const newUser = { ...user, role: newRole };
      setUser(newUser);
      localStorage.setItem("user", JSON.stringify(newUser));
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, switchRole }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
