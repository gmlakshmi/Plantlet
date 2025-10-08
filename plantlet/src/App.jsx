// src/App.jsx
import React, { useMemo } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Sections
import PlantletHome from "./Components/PlantletHome";
import GrowFeatures from "./Components/GrowFeatures";
import CommunityCTA from "./Components/communityCTA"; // check filename case

// Auth
import Login from "./Components/Login";
import SignUp from "./Components/SignUp";

// Pages
import Seeds from "./Components/Seeds";
import SeedsPage from "./Components/SeedsPage";
import FruitsSeeds from "./Components/FruitsSeeds";
import SpinachSeeds from "./Components/SpinachSeeds";
import GrainSeeds from "./Components/GrainSeeds";
import GardeningTools from "./Components/GardeningTools";
import Cart from "./Components/Cart";
import Checkout from "./Components/Checkout";
import OrderSuccess from "./Components/OrderSuccess";
import TrackOrder from "./Components/TrackOrder";

// Strict session helpers
function getSession() {
  try {
    const raw = localStorage.getItem("loggedInUser");
    if (!raw) return null;
    const obj = JSON.parse(raw);
    // Validate minimal shape; clear corrupted sessions to avoid false positives
    if (!obj || typeof obj !== "object" || !obj.email) {
      localStorage.removeItem("loggedInUser");
      return null;
    }
    return obj;
  } catch {
    localStorage.removeItem("loggedInUser");
    return null;
  }
}
function isAuthed() {
  return !!getSession();
}

// Route guards
function ProtectedRoute({ children }) {
  return isAuthed() ? children : <Navigate to="/login" replace />; // v6 recommended pattern [web:69]
}
// Important: keep Login/SignUp public so the form can render;
// do NOT redirect from here unless a confirmed session exists.
function PublicOnly({ children }) {
  return isAuthed() ? <Navigate to="/home" replace /> : children; // only redirect when session is valid [web:79]
}

function Home() {
  return (
    <>
      <PlantletHome />
      <GrowFeatures />
      <CommunityCTA />
    </>
  );
}

export default function App() {
  // Useful debugging: shows current session in dev tools on each render
  useMemo(() => {
    if (import.meta?.env?.DEV) {
      // eslint-disable-next-line no-console
      console.log("Auth snapshot:", getSession());
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* Dynamic landing */}
        <Route
          path="/"
          element={<Navigate to={isAuthed() ? "/home" : "/login"} replace />} // avoid loops by basing on sanitized session [web:79]
        />

        {/* Auth (public) */}
        <Route
          path="/login"
          element={
            <PublicOnly>
              <Login />
            </PublicOnly>
          }
        />
        <Route
          path="/signup"
          element={
            <PublicOnly>
              <SignUp />
            </PublicOnly>
          }
        />

        {/* Protected content */}
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
        <Route
          path="/seedspage"
          element={
            <ProtectedRoute>
              <SeedsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/seeds/fruits"
          element={
            <ProtectedRoute>
              <FruitsSeeds />
            </ProtectedRoute>
          }
        />
        <Route
          path="/seeds/vegetables"
          element={
            <ProtectedRoute>
              <Seeds />
            </ProtectedRoute>
          }
        />
        <Route
          path="/seeds/spinach"
          element={
            <ProtectedRoute>
              <SpinachSeeds />
            </ProtectedRoute>
          }
        />
        <Route
          path="/seeds/grains"
          element={
            <ProtectedRoute>
              <GrainSeeds />
            </ProtectedRoute>
          }
        />
        <Route
          path="/gardening-tools"
          element={
            <ProtectedRoute>
              <GardeningTools />
            </ProtectedRoute>
          }
        />
        <Route
          path="/seeds"
          element={
            <ProtectedRoute>
              <Seeds />
            </ProtectedRoute>
          }
        />
        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart />
            </ProtectedRoute>
          }
        />
        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />
        <Route
          path="/order-success"
          element={
            <ProtectedRoute>
              <OrderSuccess />
            </ProtectedRoute>
          }
        />
        <Route
          path="/orders/track"
          element={
            <ProtectedRoute>
              <TrackOrder />
            </ProtectedRoute>
          }
        />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
