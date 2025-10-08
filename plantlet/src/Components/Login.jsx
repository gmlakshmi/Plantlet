// src/Components/Login.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

const USERS_KEY = "users";

function readUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

// Optional SHA-256 if SignUp hashed the password
async function hashSHA256(text) {
  if (!crypto?.subtle) return null;
  const enc = new TextEncoder().encode(text);
  const buf = await crypto.subtle.digest("SHA-256", enc);
  const bytes = new Uint8Array(buf);
  return Array.from(bytes).map((b) => b.toString(16).padStart(2, "0")).join("");
}

async function comparePassword(input, stored) {
  const looksHashed = typeof stored === "string" && /^[a-f0-9]{64}$/i.test(stored);
  if (looksHashed) {
    const hashed = await hashSHA256(input);
    return hashed && hashed.toLowerCase() === stored.toLowerCase();
  }
  return input === stored;
}

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const email = form.email.trim().toLowerCase();
      const password = form.password.trim();

      const users = readUsers();
      const user = users.find((u) => (u.email || "").toLowerCase() === email);

      if (!user || !(await comparePassword(password, user.password))) {
        throw new Error("Invalid credentials");
      }

      localStorage.setItem(
        "loggedInUser",
        JSON.stringify({
          id: user.id,
          name: user.name,
          email: user.email,
          photoUrl: user.photoUrl || null,
        })
      );

      navigate("/home", { replace: true });
    } catch (err) {
      setError(err.message || "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <div className="auth-card">
        <h1 className="auth-title">Login</h1>
        <p className="auth-sub">Enter your email below to login to your account</p>
        <form onSubmit={handleLogin}>
          <label className="field-label" htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            className="field"
            placeholder="m@example.com"
            value={form.email}
            onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
            required
          />
          <div className="row">
            <label className="field-label" htmlFor="password">Password</label>
            <a className="link subtle" href="/forgot">Forgot your password?</a>
          </div>
          <input
            id="password"
            type="password"
            className="field"
            placeholder="••••••••"
            value={form.password}
            onChange={(e) => setForm((f) => ({ ...f, password: e.target.value }))}
            required
          />
          {error && <p className="error">{error}</p>}
          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        <button className="btn btn-ghost" type="button" disabled>Login with Google</button>
        <p className="auth-footer">
          Don’t have an account? <Link className="link" to="/signup">Sign up</Link>
        </p>
      </div>
    </main>
  );
}
