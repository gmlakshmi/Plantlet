// src/Components/PlantletHome.jsx
import React, { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./PlantletHome.css";

function getSession() {
  try {
    const raw = localStorage.getItem("loggedInUser");
    return raw ? JSON.parse(raw) : null; // read session [MDN getItem]
  } catch {
    return null;
  }
}

export default function PlantletHome() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [session, setSession] = useState(() => getSession());
  const menuRef = useRef(null);
  const btnRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    function onDocClick(e) {
      if (!menuOpen) return;
      const target = e.target;
      if (menuRef.current && !menuRef.current.contains(target) &&
          btnRef.current && !btnRef.current.contains(target)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [menuOpen]);

  // Sync session if changed in other tabs
  useEffect(() => {
    function onStorage(e) {
      if (e.key === "loggedInUser") {
        setSession(getSession()); // reacts to cross-tab changes
      }
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  function handleToggleMenu() {
    setMenuOpen((v) => !v); // toggle pop-up
  }

  function handleLogout() {
    try {
      localStorage.removeItem("loggedInUser"); // clear session [MDN removeItem]
    } catch {}
    setSession(null);
    setMenuOpen(false);
    navigate("/login", { replace: true }); // redirect to login [useNavigate]
  }

  function gotoLogin() {
    setMenuOpen(false);
    navigate("/login", { replace: true }); // go to login [useNavigate]
  }

  function gotoSignup() {
    setMenuOpen(false);
    navigate("/signup", { replace: true }); // go to signup [useNavigate]
  }

  return (
    <div className="page">
      <nav className="nav">
        <div className="nav-left">
          <Link to="/" className="logo-link">
            <span className="logo-mark" aria-hidden="true">🌿</span>
            <span className="brand">Plantlet</span>
          </Link>
        </div>

        

        <div className="nav-actions" style={{ position: "relative" }}>
          <button
            className="icon-btn"
            aria-label="Account"
            ref={btnRef}
            onClick={handleToggleMenu}
            title="Account"
          >
            👤
          </button>
          <button className="icon-btn" aria-label="Cart" onClick={() => navigate("/cart")}>
            🛒
          </button>

          {menuOpen && (
            <div
              ref={menuRef}
              className="account-menu"
              role="menu"
              aria-label="Account menu"
            >
              {session ? (
                <div className="menu-section">
                  <div className="user-row">
                    <div className="avatar">
                      {session.photoUrl ? (
                        <img src={session.photoUrl} alt={session.name || session.email} />
                      ) : (
                        <span className="avatar-fallback">{(session.name || session.email || "?").charAt(0).toUpperCase()}</span>
                      )}
                    </div>
                    <div className="user-info">
                      <div className="user-name">{session.name || "User"}</div>
                      <div className="user-email">{session.email}</div>
                    </div>
                  </div>
                  <button className="menu-btn danger" onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              ) : (
                <div className="menu-section">
                  <div className="user-info">
                    <div className="user-name">Not logged in</div>
                  </div>
                  <button className="menu-btn" onClick={gotoLogin}>Login</button>
                  <button className="menu-btn outline" onClick={gotoSignup}>Sign up</button>
                </div>
              )}
            </div>
          )}
        </div>
      </nav>

      <header className="hero">
        <div className="hero-content">
          <h1 className="hero-title">To plant a garden is to believe in tomorrow.</h1>
          <p className="hero-sub">Let us provide the seeds and tools for your future harvest.</p>
          <a href="#growfeatures" className="cta">Start Planting <span className="arrow">→</span></a>
        </div>
      </header>
    </div>
  );
}
