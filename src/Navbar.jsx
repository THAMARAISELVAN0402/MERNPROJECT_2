import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Navbar.css";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/history", label: "History" },
  { to: "/stats", label: "Stats" },
  { to: "/records", label: "Records" },
  { to: "/achievements", label: "Achievements" },
  { to: "/centuries", label: "Century Gallery" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const handleSignOut = () => {
    localStorage.removeItem("isLoggedIn");
    setOpen(false);
    navigate("/login");
  };

  return (
    <header className="vk-nav">
      <div className="vk-nav-inner">
        <NavLink to="/" className="vk-nav-brand" onClick={() => setOpen(false)}>
          KING<span>18</span>
        </NavLink>

        <button
          className="vk-nav-toggle"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`vk-nav-links ${open ? "is-open" : ""}`}>
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === "/"}
              className={({ isActive }) =>
                "vk-nav-link" + (isActive ? " is-active" : "")
              }
              onClick={() => setOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
          <button className="vk-signout-button" onClick={handleSignOut}>
            Sign Out
          </button>
        </nav>
      </div>
    </header>
  );
}
