import React, { useEffect, useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Toast from "./components/Toast";
import HomePage from "./pages/HomePage";
import AddBookPage from "./pages/AddBookPage";
import SavedBooks from "./pages/SavedBooks";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import Dashboard from "./pages/Dashboard";
import SearchPage from "./pages/SearchPage";
import Profile from "./pages/Profile";
import { AnimatePresence, motion } from "framer-motion";
import { AuthProvider, useAuth } from "./context/AuthContext";

// ----------------- WRAPPER for Auth (to access user) -----------------
function AppInner() {
  const { user } = useAuth();

  const [darkMode, setDarkMode] = useState(false);

  // ---------------- TOAST SYSTEM ----------------
  const [toast, setToast] = useState(false);
  const [toastMsg, setToastMsg] = useState("");

  function showToast(msg) {
    setToastMsg(msg);
    setToast(true);

    setTimeout(() => {
      setToast(false);
    }, 2000);
  }
  // ------------------------------------------------

  // ---------------- USER SPECIFIC BOOK STORAGE ----------------
  const storageKey = user ? `bv_books_${user.email}` : null;

  const [books, setBooks] = useState([]);

  // Load books when user changes
  useEffect(() => {
    if (user) {
      const raw = localStorage.getItem(storageKey);
      setBooks(raw ? JSON.parse(raw) : []);
    } else {
      setBooks([]); // logout → empty storage
    }
  }, [user]);

  // Save books only for logged-in user
  useEffect(() => {
    if (user) {
      localStorage.setItem(storageKey, JSON.stringify(books));
    }
  }, [books, user, storageKey]);

  // ---------------- ADD BOOK ----------------
  function handleAdd(book) {
    const normalized = { favorited: false, notes: [], ...book };

    setBooks((s) => [normalized, ...s]);

    showToast("Book Added Successfully ✔");
  }

  return (
    <>
      <Toast show={toast} message={toastMsg} />

      <Navbar
        darkMode={darkMode}
        toggleDark={() => setDarkMode((d) => !d)}
      />

      <main className="min-h-[70vh]">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          <Route
            path="/"
            element={<HomePage demoBooks={books.slice(0, 6)} />}
          />

          <Route
            path="/search"
            element={<SearchPage onAdd={handleAdd} showToast={showToast} />}
          />

          <Route
            path="/add"
            element={<AddBookPage onAdd={handleAdd} showToast={showToast} />}
          />

          {/* ✅ IMPORTANT FIX: setBooks added here */}
          <Route
            path="/saved"
            element={<SavedBooks books={books} setBooks={setBooks} />}
          />

          <Route path="/dashboard" element={<Dashboard books={books} />} />

          <Route path="/profile" element={<Profile />} />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </main>

      <footer
        className={`py-6 text-center text-sm opacity-80 ${
          darkMode
            ? "bg-gray-900 text-gray-400"
            : "bg-gray-50 text-gray-600"
        }`}
      >
        © 2025 LuminoReads — Designed & Developed by Balram.
      </footer>
    </>
  );
}

// -------------- WRAP AppInner inside AuthProvider --------------
export default function App() {
  return (
    <AuthProvider>
      <Router>
        <AnimatePresence mode="wait">
          <AppInner />
        </AnimatePresence>
      </Router>
    </AuthProvider>
  );
}
