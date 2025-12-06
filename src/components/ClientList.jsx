// src/components/ClientList.jsx
import React from "react";
import "./ClientList.css";

function ClientList({ clients, updateClients }) {
  const payDebt = (index) => {
    const newClients = [...clients];
    newClients.splice(index, 1);
    updateClients(newClients);
  };

  const addDebt = (index) => {
    const amount = parseFloat(prompt("Ajouter montant à la dette :"));
    if (!isNaN(amount)) {
      const newClients = [...clients];
      newClients[index].debt += amount;
      updateClients(newClients);
    }
  };

  const reduceDebt = (index) => {
    const amount = parseFloat(prompt("Réduire montant de la dette :"));
    if (!isNaN(amount)) {
      const newClients = [...clients];
      newClients[index].debt -= amount;
      if (newClients[index].debt < 0) newClients[index].debt = 0;
      updateClients(newClients);
    }
  };

  return (
    <div className="client-list-container">
      <h3 className="client-title">Liste des clients</h3>

      <ul className="client-list">
        {clients.map((client, index) => (
          <li key={index} className="client-item">
            <span className="client-name">{client.name}</span>
            <span className="client-debt">{client.debt} DA</span>

            <div className="client-buttons">
              <button className="btn add" onClick={() => addDebt(index)}>+</button>
              <button className="btn reduce" onClick={() => reduceDebt(index)}>-</button>
              <button className="btn pay" onClick={() => payDebt(index)}>Payé</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ClientList;
