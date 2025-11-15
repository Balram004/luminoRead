import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../context/AuthContext";
export default function Navbar({ darkMode, toggleDark }) {
  const { user, logout, updateProfile } = useAuth();
  const [menu, setMenu] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [name, setName] = useState(user?.name || "");
  const [avatar, setAvatar] = useState(user?.avatar || null);
  const loc = useLocation();
  const navigate = useNavigate();
  function handleLogout() {
    logout();
    navigate("/login");
  }
  function handleFile(f) {
    if (!f) return;
    const r = new FileReader();
    r.onload = () => setAvatar(r.result);
    r.readAsDataURL(f);
  }
  function save() {
    updateProfile({ name, avatar });
    setEditOpen(false);
  }
  const greeting =
    new Date().getHours() < 12
      ? "Good Morning"
      : new Date().getHours() < 18
      ? "Good Afternoon"
      : "Good Evening";
  return (
    <>
      {/* nav */}
      <nav
        className={`w-full py-4 px-6 flex items-center justify-between ${
          darkMode ? "bg-gray-800 text-gray-100" : "bg-white text-gray-900"
        } shadow`}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-md flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-500 text-white font-bold">
            BV
          </div>
          <div>
            <div className="font-semibold">BookVault</div>
            <div className="text-xs opacity-70">Final</div>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className={`px-3 py-2 rounded-md ${
              loc.pathname === "/"
                ? "bg-indigo-100 text-indigo-700"
                : "hover:bg-indigo-50"
            }`}
          >
            Home
          </Link>
          <Link
            to="/search"
            className={`px-3 py-2 rounded-md ${
              loc.pathname === "/search"
                ? "bg-indigo-100 text-indigo-700"
                : "hover:bg-indigo-50"
            }`}
          >
            Search
          </Link>
          <Link
            to="/dashboard"
            className={`px-3 py-2 rounded-md ${
              loc.pathname === "/dashboard"
                ? "bg-indigo-100 text-indigo-700"
                : "hover:bg-indigo-50"
            }`}
          >
            Dashboard
          </Link>
          <Link
            to="/profile"
            className={`px-3 py-2 rounded-md ${
              loc.pathname === "/profile"
                ? "bg-indigo-100 text-indigo-700"
                : "hover:bg-indigo-50"
            }`}
          >
            Profile
          </Link>
          <button
            onClick={toggleDark}
            className="ml-2 px-2 py-1 rounded-full bg-gray-100 hover:bg-gray-200"
          >
            {darkMode ? "🌙" : "🌞"}
          </button>
          {user ? (
            <div className="relative">
              <button
                onClick={() => setMenu((p) => !p)}
                className="flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-indigo-500 to-blue-500 text-white"
              >
                <div className="w-8 h-8 rounded-full overflow-hidden bg-white/20">
                  {user.avatar ? (
                    <img
                      src={user.avatar}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="font-bold">
                      {user.name?.[0]?.toUpperCase()}
                    </span>
                  )}
                </div>
                <span className="hidden sm:block text-sm">
                  {greeting}, {user.name}
                </span>
              </button>
              {menu && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute right-0 mt-2 bg-white shadow rounded-lg w-48 overflow-hidden"
                >
                  <button
                    onClick={() => {
                      setEditOpen(true);
                      setMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Edit Profile
                  </button>
                  <button
                    onClick={() => {
                      handleLogout();
                      setMenu(false);
                    }}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </motion.div>
              )}{" "}
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="px-3 py-2 rounded-md bg-indigo-600 text-white"
              >
                Login
              </Link>
              <Link to="/signup" className="px-3 py-2 rounded-md border">
                Sign up
              </Link>
            </>
          )}
        </div>
      </nav>
      {editOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 shadow-2xl w-[90%] md:w-[420px]">
            <h3 className="text-lg font-semibold mb-3">Edit Profile</h3>
            <div className="flex items-start gap-4">
              <div className="w-24 h-24 rounded-md overflow-hidden bg-gray-100 flex items-center justify-center">
                {avatar ? (
                  <img src={avatar} className="w-full h-full object-cover" />
                ) : (
                  <div className="text-gray-400">No avatar</div>
                )}
              </div>
              <div className="flex-1">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2 border rounded-md mb-2"
                  placeholder="Your name"
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFile(e.target.files[0])}
                  className="mb-2"
                />
                <div className="flex justify-end gap-2 mt-3">
                  <button
                    onClick={() => setEditOpen(false)}
                    className="px-4 py-2 rounded-lg border"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={save}
                    className="px-4 py-2 rounded-lg bg-indigo-600 text-white"
                  >
                    Save
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
