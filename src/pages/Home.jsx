import React, { useState } from "react";
import "./Home.css";

const petsData = [
  { id: 1, name: "Fluffy", type: "Cat", age: "2 yrs" },
  { id: 2, name: "Buddy", type: "Dog", age: "3 yrs" },
  { id: 3, name: "Chirpy", type: "Bird", age: "1 yr" },
];

const Home = () => {
  const [filter, setFilter] = useState("All");
  const [pets, setPets] = useState(petsData);
  const [showModal, setShowModal] = useState(false);
  const [newPet, setNewPet] = useState({ name: "", type: "Cat", age: "" });

  const filteredPets = pets.filter(
    (pet) => filter === "All" || pet.type === filter
  );

  const handleAddPet = (e) => {
    e.preventDefault();
    setPets([...pets, { ...newPet, id: pets.length + 1 }]);
    setNewPet({ name: "", type: "Cat", age: "" });
    setShowModal(false);
  };

  return (
    <div className="home-container">
      {/* Hero Section */}
      <section className="hero">
        <h1>💜 Find Your Pawfect Friend Today!</h1>
        <p>Adopt, Love, and Make a Friend Fur-ever 🐾</p>
      </section>

      {/* Filter Buttons */}
      <div className="filter-buttons">
        {["All", "Cat", "Dog", "Bird"].map((type) => (
          <button
            key={type}
            className={filter === type ? "active" : ""}
            onClick={() => setFilter(type)}
          >
            {type === "Cat" ? "🐱 Cat" : type === "Dog" ? "🐶 Dog" : type === "Bird" ? "🐦 Bird" : "All Pets"}
          </button>
        ))}
      </div>

      {/* Pets Cards */}
      <section className="pet-cards">
        {filteredPets.map((pet) => (
          <div key={pet.id} className="card">
            <h2>{pet.name}</h2>
            <p>Type: {pet.type}</p>
            <p>Age: {pet.age}</p>
            <button className="button">Adopt Me 🐾</button>
          </div>
        ))}

        {/* Add Pet Card */}
        <div className="card add-pet" onClick={() => setShowModal(true)}>
          <h2>➕ Add a Pet</h2>
          <p>Are you a shelter or pet owner? Add your pet here!</p>
          <button className="button">Add Pet</button>
        </div>
      </section>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h2>Add New Pet 🐾</h2>
            <form onSubmit={handleAddPet} className="modal-form">
              <input
                type="text"
                placeholder="Pet Name"
                value={newPet.name}
                onChange={(e) => setNewPet({ ...newPet, name: e.target.value })}
                required
              />
              <select
                value={newPet.type}
                onChange={(e) => setNewPet({ ...newPet, type: e.target.value })}
              >
                <option value="Cat">🐱 Cat</option>
                <option value="Dog">🐶 Dog</option>
                <option value="Bird">🐦 Bird</option>
              </select>
              <input
                type="text"
                placeholder="Pet Age"
                value={newPet.age}
                onChange={(e) => setNewPet({ ...newPet, age: e.target.value })}
                required
              />
              <button type="submit" className="button">
                Add Pet
              </button>
              <button
                type="button"
                className="button cancel"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;
