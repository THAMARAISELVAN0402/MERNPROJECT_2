import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
// import logo from "./csklogo.jpg";
import virat from "./bg.jpg";
import "../App.css";
import "./login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const fromPath = location.state?.from?.pathname || "/history";

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      setMessage("Please enter both email and password.");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Login failed");
        return;
      }

      setMessage(
        data.message || "Login successful. Welcome to the CSK Fan Club!"
      );

      // Mark the user as logged in so the protected routes in App.js
      // (History, Stats, Records, Achievements, Century Gallery) unlock.
      localStorage.setItem("isLoggedIn", "true");

      setEmail("");
      setPassword("");

      // Send them into the protected hub after a short delay so they
      // see the success message first.
      setTimeout(() => {
        setMessage("");
        navigate(fromPath, { replace: true });
      }, 1000);
    } catch (err) {
      setMessage("Server error. Please try again later.");
    }
  };

  return (
    <div className="auth-page">
      <aside
        className="auth-panel auth-panel-left login-bg"
        style={{ backgroundImage: `url(${virat})` }}
      >
        <div className="login-overlay">
          <h1>Welcome Back</h1>
          <p>
            Celebrate the legacy of the King.
          </p>
        </div>
      </aside>

      <main className="auth-panel auth-panel-right">
        <div className="auth-card">
          <h2>Login In</h2>
          <p>Login using your registered account.</p>

          {message && <p className="form-message">{message}</p>}

          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button className="auth-button" type="submit">
              Login In
            </button>
          </form>

          <p className="form-footer">
            Be with us? <Link to="/register">Create an account</Link>
          </p>
        </div>
      </main>
    </div>
  );
}

export default Login;