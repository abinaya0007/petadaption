import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (!role) {
      alert("Please select your role!");
      return;
    }

    // Normally, you'd check credentials from a backend
    // For now, just simulate login
    if (role === "adopter") navigate("/adopter-home");
    else if (role === "owner") navigate("/owner-dashboard");
    else if (role === "shelter") navigate("/shelter-dashboard");
  };

  return (
    <div className="login-container">
      <h2 className="app-title">💜 Pawfect Match Login</h2>
      <form onSubmit={handleLogin} className="login-form">
        <label>Email</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <label>Select Role</label>
        <div className="role-buttons">
          <button
            type="button"
            className={role === "adopter" ? "active" : ""}
            onClick={() => setRole("adopter")}
          >
            🐾 Adopter
          </button>
          <button
            type="button"
            className={role === "owner" ? "active" : ""}
            onClick={() => setRole("owner")}
          >
            🐶 Pet Owner
          </button>
          <button
            type="button"
            className={role === "shelter" ? "active" : ""}
            onClick={() => setRole("shelter")}
          >
            🏠 Shelter
          </button>
        </div>

        <button type="submit" className="login-btn">
          Login
        </button>
      </form>
    </div>
  );
}
