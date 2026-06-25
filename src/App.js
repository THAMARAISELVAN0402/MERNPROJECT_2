import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  Navigate,
  useLocation,
} from "react-router-dom";

import logo from "./virat.png";
import "./App.css";

import Login from "./pages/login";
import Reg from "./pages/reg";

import Navbar from "./Navbar";
import History from "./History";
import Stats from "./Stats";
import Records from "./Records";
import Achievements from "./Achievements";
import CenturyGallery from "./CenturyGallery";

function HomePage() {
  return (
    <header className="App-header">
      <img src={logo} className="App-logo" alt="Virat Kohli" />

      <h2 style={{ color: "black" }}>Welcome to Team Virat Hub👑</h2>

      <p style={{ color: "#333", marginTop: "1rem" }}>
        One passion. One legend. One King.
      </p>

      <Link to="/login">
        <button className="login-front-btn">Login</button>
      </Link>
    </header>
  );
}

// Shown after a successful login — has the navbar so the user can
// jump into History / Stats / Records / Achievements / Century Gallery.
function Hub() {
  return (
    <>
      <Navbar />
      <header className="App-header">
        <img src={logo} className="App-logo" alt="Virat Kohli" />
        <h2 style={{ color: "black" }}>Welcome back, King's fan 👑</h2>
        <p style={{ color: "#333", marginTop: "1rem" }}>
          Pick a section from the menu above to explore.
        </p>
      </header>
    </>
  );
}

// Blocks access to a route unless the user is logged in.
// Login.js sets localStorage "isLoggedIn" = "true" on success.
function ProtectedRoute({ children }) {
  const location = useLocation();
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  return isLoggedIn ? (
    children
  ) : (
    <Navigate to="/login" replace state={{ from: location }} />
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Reg />} />

        {/* Everything below only opens up after a successful login */}
        <Route
          path="/hub"
          element={
            <ProtectedRoute>
              <Hub />
            </ProtectedRoute>
          }
        />
        <Route
          path="/history"
          element={
            <ProtectedRoute>
              <Navbar />
              <History />
            </ProtectedRoute>
          }
        />
        <Route
          path="/stats"
          element={
            <ProtectedRoute>
              <Navbar />
              <Stats />
            </ProtectedRoute>
          }
        />
        <Route
          path="/records"
          element={
            <ProtectedRoute>
              <Navbar />
              <Records />
            </ProtectedRoute>
          }
        />
        <Route
          path="/achievements"
          element={
            <ProtectedRoute>
              <Navbar />
              <Achievements />
            </ProtectedRoute>
          }
        />
        <Route
          path="/centuries"
          element={
            <ProtectedRoute>
              <Navbar />
              <CenturyGallery />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;