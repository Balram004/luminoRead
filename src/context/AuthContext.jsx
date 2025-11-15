import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("bv_user")) || null;
    } catch {
      return null;
    }
  });

  // Save logged-in user persistently
  useEffect(() => {
    if (user) localStorage.setItem("bv_user", JSON.stringify(user));
    else localStorage.removeItem("bv_user");
  }, [user]);

  // ------------------ LOGIN ------------------
  const login = (email, password) => {
    const stored = JSON.parse(localStorage.getItem("bv_users") || "[]");
    const found = stored.find(
      (u) => u.email === email && u.password === password
    );

    if (found) {
      setUser(found);

      // If this user has no book storage, create an empty list
      if (!localStorage.getItem(`bv_books_${email}`)) {
        localStorage.setItem(`bv_books_${email}`, JSON.stringify([]));
      }

      return true;
    }
    return false;
  };

  // ------------------ SIGNUP ------------------
  const signup = (name, email, password, avatar) => {
    const stored = JSON.parse(localStorage.getItem("bv_users") || "[]");

    // Email already exists?
    if (stored.find((u) => u.email === email)) return false;

    const newU = { name, email, password, avatar };
    stored.push(newU);

    localStorage.setItem("bv_users", JSON.stringify(stored));
    setUser(newU);

    // Create empty book list for new user
    localStorage.setItem(`bv_books_${email}`, JSON.stringify([]));

    return true;
  };

  // ------------------ LOGOUT ------------------
  const logout = () => {
    setUser(null);
  };

  // ------------------ UPDATE PROFILE ------------------
  const updateProfile = (patch) => {
    const stored = JSON.parse(localStorage.getItem("bv_users") || "[]");

    const updated = stored.map((u) =>
      u.email === user.email ? { ...u, ...patch } : u
    );

    localStorage.setItem("bv_users", JSON.stringify(updated));

    const newUser = { ...user, ...patch };
    setUser(newUser);
  };

  return (
    <AuthContext.Provider
      value={{ user, login, signup, logout, updateProfile }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
