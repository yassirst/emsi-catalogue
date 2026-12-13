// Comptes fictifs pour le TP (jamais de mots de passe dans le code d'une vraie application !)
export const users = [
  { id: 1, login: "admin", motDePasse: "1234", nom: "Enseignant", role: "admin" },
  { id: 2, login: "emsi", motDePasse: "2026", nom: "Etudiant EMSI", role: "etudiant" },
  // Exercice 1 : troisième compte
  { id: 3, login: "yassir", motDePasse: "2026", nom: "Yassir", role: "etudiant" }
];

// Renvoie l'utilisateur si login/mot de passe corrects, sinon null
export function verifierLogin(login, motDePasse) {
  const trouve = users.find(u => u.login === login && u.motDePasse === motDePasse);
  return trouve ?? null;
}
