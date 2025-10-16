// src/pages/OwnerDashboard.jsx
import React, { useState } from "react";
import PetCard from "../components/PetCard";

const myPets = [
  { id: 1, name: "Fluffy", type: "Cat", age: 2, location: "Mumbai", vet: "Dr. Mehra" },
  { id: 2, name: "Buddy", type: "Dog", age: 3, location: "Delhi", vet: "Dr. Singh" },
];

const OwnerDashboard = () => {
  const [search, setSearch] = useState("");

  const filteredPets = myPets.filter(
    (pet) =>
      pet.name.toLowerCase().includes(search.toLowerCase()) ||
      pet.type.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "2rem" }}>
      <h2 style={{ color: "#4b0082", marginBottom: "1rem" }}>🐶 Your Pets</h2>
      <input
        type="text"
        placeholder="Search pets by name/type..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-input"
      />
      <div className="container">
        {filteredPets.map((pet) => (
          <PetCard key={pet.id} pet={pet} actionBtn="Edit / Remove" />
        ))}
      </div>
    </div>
  );
};

export default OwnerDashboard;
