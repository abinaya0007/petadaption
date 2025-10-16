// src/components/PetCard.jsx
import React from "react";

const PetCard = ({ pet, actionBtn }) => {
  return (
    <div className="card">
      <h3>{pet.name} 🐾</h3>
      <p>Type: {pet.type}</p>
      <p>Age: {pet.age} yrs</p>
      <p>Location: {pet.location}</p>
      <p>Vet: {pet.vet}</p>
      {actionBtn && <button className="button">{actionBtn}</button>}
    </div>
  );
};

export default PetCard;
