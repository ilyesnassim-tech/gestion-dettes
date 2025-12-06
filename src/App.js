// src/App.js
import React, { useState } from "react";
import Login from "./components/Login";
import UserDashboard from "./components/UserDashboard";
import { users } from "./utils/storage";
import "./App.css";

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  const handleLogin = (username, password) => {
    const user = users.find(
      (u) => u.username === username && u.password === password
    );
    if (user) setCurrentUser(user);
    else alert("Nom ou mot de passe incorrect !");
  };

  return (
    <div className="app-container">
      <h1>Gestion des Dettes - Epicier</h1>
      {!currentUser ? (
        <Login onLogin={handleLogin} />
      ) : (
        <UserDashboard user={currentUser} />
      )}
    </div>
  );
}

export default App;
