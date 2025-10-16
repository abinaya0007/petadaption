import React from "react";
import { useParams } from "react-router-dom";

const PetDetails = () => {
  const { id } = useParams();
  const pet = { id, name: "Fluffy", type: "Cat", description: "Very friendly and loves cuddles." };

  return (
    <div className="container">
      <div className="card">
        <h2>{pet.name}</h2>
        <p>Type: {pet.type}</p>
        <p>{pet.description}</p>
        <button className="button">Adopt Me</button>
      </div>
    </div>
  );
};

export default PetDetails;

