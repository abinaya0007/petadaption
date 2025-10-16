import React from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const userType = localStorage.getItem("userType");

  const handleLogout = () => {
    localStorage.removeItem("userType");
    navigate("/login");
  };

  return (
    <nav className="navbar">
      <div className="logo" onClick={() => navigate("/")}>
        🐾 <span className="brand">Pawfect Match</span>
      </div>

      <ul className="nav-links">
        {userType === "adopter" && (
          <>
            <li><Link to="/adopter-home">Browse Pets</Link></li>
            <li><Link to="/messages">Messages</Link></li>
          </>
        )}

        {userType === "owner" && (
          <>
            <li><Link to="/owner-dashboard">My Pets</Link></li>
            <li><Link to="/messages">Messages</Link></li>
          </>
        )}

        {userType === "shelter" && (
          <>
            <li><Link to="/shelter-dashboard">Manage Pets</Link></li>
            <li><Link to="/messages">Messages</Link></li>
          </>
        )}

        {!userType && (
          <>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/login">Login</Link></li>
          </>
        )}

        {userType && (
          <li><button className="logout-btn" onClick={handleLogout}>Logout</button></li>
        )}
      </ul>
    </nav>
  );
}
