import React, { useState } from "react";

const AddPet = () => {
  const [pet, setPet] = useState({ name: "", type: "" });

  const handleChange = (e) => {
    setPet({ ...pet, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Pet added: ${pet.name} (${pet.type})`);
    setPet({ name: "", type: "" });
  };

  return (
    <div className="container">
      <div className="card">
        <h2>Add a New Pet</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            value={pet.name}
            onChange={handleChange}
            placeholder="Pet Name"
            required
          />
          <input
            type="text"
            name="type"
            value={pet.type}
            onChange={handleChange}
            placeholder="Pet Type"
            required
          />
          <button className="button" type="submit">Add Pet</button>
        </form>
      </div>
    </div>
  );
};

export default AddPet;
