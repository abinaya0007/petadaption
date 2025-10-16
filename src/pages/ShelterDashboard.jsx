// src/pages/ShelterDashboard.jsx
import React, { useState } from "react";
import PetCard from "../components/PetCard";

const shelterPets = [
  { id: 1, name: "Chirpy", type: "Bird", age: 1, location: "Bangalore", vet: "Dr. Rao" },
  { id: 2, name: "Buddy", type: "Dog", age: 3, location: "Delhi", vet: "Dr. Singh" },
];

const ShelterDashboard = () => {
  const [search, setSearch] = useState("");

  const filteredPets = shelterPets.filter(
    (pet) =>
      pet.name.toLowerCase().includes(search.toLowerCase()) ||
      pet.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "2rem" }}>
      <h2 style={{ color: "#4b0082", marginBottom: "1rem" }}>🏠 Pets in Shelter</h2>
      <input
        type="text"
        placeholder="Search pets by name/type..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />
      <div className="container">
        {filteredPets.map((pet) => (
          <PetCard key={pet.id} pet={pet} actionBtn="Approve Adoption ✅" />
        ))}
      </div>
    </div>
  );
};

export default ShelterDashboard;
