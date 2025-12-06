// src/utils/storage.js

// Liste des utilisateurs
export const users = [
  { username: "admin", password: "admin123" },
  { username: "user1", password: "user123" },
  { username: "user2", password: "user123" },
  // Tu peux ajouter jusqu'à 10 utilisateurs si tu veux
];

// Récupérer les clients d'un utilisateur depuis LocalStorage
export const getClients = (username) => {
  const clientsJSON = localStorage.getItem(`clients_${username}`);
  if (clientsJSON) {
    return JSON.parse(clientsJSON);
  }
  return [];
};

// Sauvegarder les clients d'un utilisateur dans LocalStorage
export const saveClients = (username, clients) => {
  localStorage.setItem(`clients_${username}`, JSON.stringify(clients));
};

// Ajouter un nouvel utilisateur (Admin uniquement)
export const addUser = (newUser) => {
  const exists = users.some(u => u.username === newUser.username);
  if (!exists && users.length < 10) {
    users.push(newUser);
    return true; // succès
  }
  return false; // déjà existant ou limite atteinte
};

// Supprimer un utilisateur (Admin uniquement)
export const removeUser = (username) => {
  const index = users.findIndex(u => u.username === username);
  if (index !== -1) {
    users.splice(index, 1);
    localStorage.removeItem(`clients_${username}`); // supprime ses clients
    return true;
  }
  return false;
};
