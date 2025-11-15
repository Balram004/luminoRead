import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
export default function SignupPage() {
  const { signup } = useAuth();
  const nav = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [avatar, setAvatar] = useState(null);
  const [err, setErr] = useState("");
  function handleFile(f) {
    if (!f) return;
    const r = new FileReader();
    r.onload = () => setAvatar(r.result);
    r.readAsDataURL(f);
  }
  function submit(e) {
    e.preventDefault();
    if (signup(name, email, password, avatar)) {
      nav("/");
    } else setErr("Email already registered");
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-600">
      <div className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-lg w-96">
        <h2 className="text-2xl font-bold mb-4 text-center">Sign up</h2>
        <form onSubmit={submit} className="space-y-3">
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="Full name"
            className="w-full p-3 border rounded"
            required
          />
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="Email"
            className="w-full p-3 border rounded"
            required
          />
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            placeholder="Password"
            className="w-full p-3 border rounded"
            required
          />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => handleFile(e.target.files[0])}
          />
          {avatar && <img src={avatar} className="w-16 h-16 rounded-md mt-2" />}
          {err && <div className="text-red-500 text-sm">{err}</div>}
          <button className="w-full py-3 bg-pink-600 text-white rounded">
            Sign up
          </button>
        </form>
        <p className="text-sm text-center mt-4">
          Already have account?{" "}
          <Link to="/login" className="text-pink-600">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
