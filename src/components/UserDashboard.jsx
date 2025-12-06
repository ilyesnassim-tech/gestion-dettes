// src/components/UserDashboard.jsx
import React, { useState, useEffect } from "react";
import { getClients, saveClients, users } from "../utils/storage";
import AddClient from "./AddClient";
import ClientList from "./ClientList";
import './UserDashboard.css';

function UserDashboard({ user }) {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    setClients(getClients(user.username));
  }, [user.username]);

  const addClient = (client) => {
    if (clients.length >= 50) {
      alert("Limite de 50 clients atteinte !");
      return;
    }
    const newClients = [...clients, client];
    setClients(newClients);
    saveClients(user.username, newClients);
  };

  const updateClients = (newClients) => {
    setClients(newClients);
    saveClients(user.username, newClients);
  };

  const isAdmin = user.username === "admin";

  return (
    <div className="dashboard">
      <h2>Bienvenue, {user.username}</h2>

      {isAdmin ? (
        <div>
          <h3>Liste des utilisateurs</h3>
          <ul>
            {users.map((u, index) => (
              <li key={index}>{u.username}</li>
            ))}
          </ul>
        </div>
      ) : (
        <>
          <AddClient addClient={addClient} />
          <ClientList clients={clients} updateClients={updateClients} />
        </>
      )}
    </div>
  );
}

export default UserDashboard;
