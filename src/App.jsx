import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import AdopterHome from "./pages/AdopterHome";
import OwnerDashboard from "./pages/OwnerDashboard";
import ShelterDashboard from "./pages/ShelterDashboard";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/adopter-home" element={<AdopterHome />} />
        <Route path="/owner-dashboard" element={<OwnerDashboard />} />
        <Route path="/shelter-dashboard" element={<ShelterDashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
