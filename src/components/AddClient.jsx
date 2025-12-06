// src/components/AddClient.jsx
import React, { useState } from "react";
import "./AddClient.css";

function AddClient({ addClient }) {
  const [name, setName] = useState("");
  const [debt, setDebt] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addClient({ name, debt: parseFloat(debt) });
    setName("");
    setDebt("");
  };

  return (
    <div className="add-client-container">
      <h3 className="add-client-title">Ajouter un Client</h3>

      <form className="add-client-form" onSubmit={handleSubmit}>
        <input
          className="add-client-input"
          type="text"
          placeholder="Nom du client"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          className="add-client-input"
          type="number"
          placeholder="Montant de la dette"
          value={debt}
          onChange={(e) => setDebt(e.target.value)}
          required
        />

        <button className="add-client-button" type="submit">
          Ajouter Client
        </button>
      </form>
    </div>
  );
}

export default AddClient;
