// src/Components/SignUp.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SignUp.css";

const USERS_KEY = "users";

function readUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

// Dev-only hashing; production should use a backend with proper password hashing
async function hashPassword(password) {
  try {
    if (!crypto?.subtle) return password;
    const enc = new TextEncoder();
    const buf = await crypto.subtle.digest("SHA-256", enc.encode(password));
    const bytes = new Uint8Array(buf);
    return Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
  } catch {
    return password;
  }
}

export default function SignUp() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", photoUrl: "" });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);
    try {
      const name = form.name.trim();
      const email = form.email.trim().toLowerCase();
      const password = form.password.trim();
      const photoUrl = form.photoUrl.trim() || null;

      if (!name || !email || !password) {
        setMessage("Please fill all required fields.");
        return;
      }

      const users = readUsers();
      const emailExists = users.some((u) => (u.email || "").toLowerCase() === email);
      if (emailExists) {
        setMessage("Email already registered. Please login.");
        return;
      }

      const id = (crypto?.randomUUID && crypto.randomUUID()) || String(Date.now());
      const storedPassword = await hashPassword(password);

      const newUser = { id, name, email, password: storedPassword, photoUrl };
      writeUsers([...users, newUser]);

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({ id, name, email, photoUrl })
      );

      setMessage("Signup successful! Redirecting to Home...");
      setTimeout(() => navigate("/home", { replace: true }), 1200);
    } catch (err) {
      console.error(err);
      setMessage("Signup failed, try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-screen">
      <form className="auth-card" onSubmit={onSubmit}>
        <h2>Create account</h2>
        <label>
          Name
          <input name="name" value={form.name} onChange={onChange} required />
        </label>
        <label>
          Email
          <input name="email" type="email" value={form.email} onChange={onChange} required />
        </label>
        <label>
          Password
          <input name="password" type="password" value={form.password} onChange={onChange} required />
        </label>
        <label>
          Profile photo URL (optional)
          <input name="photoUrl" value={form.photoUrl} onChange={onChange} />
        </label>
        {message && <p className="message">{message}</p>}
        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Sign up"}
        </button>
      </form>
    </main>
  );
}
