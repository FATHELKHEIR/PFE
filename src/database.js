import { produits } from "./data";

export const produitsDeBase = produits;

export const usersDeBase = [
  { id: 1, prenom: "Admin", nom: "Lendo", email: "admin@lendo.ma", motDePasse: "admin123", telephone: "0600000001", ville: "Casablanca", role: "admin", demandeProprietaire: false },
  { id: 2, prenom: "Yassine", nom: "Bennani", email: "yassine@lendo.ma", motDePasse: "yassine123", telephone: "0600000002", ville: "Casablanca", role: "proprietaire", demandeProprietaire: false },
  { id: 3, prenom: "Salma", nom: "Idrissi", email: "salma@lendo.ma", motDePasse: "salma123", telephone: "0600000003", ville: "Rabat", role: "proprietaire", demandeProprietaire: false },
  { id: 4, prenom: "Aya", nom: "Benali", email: "aya@lendo.ma", motDePasse: "aya123", telephone: "0600000004", ville: "Marrakech", role: "locataire", demandeProprietaire: false },
  { id: 5, prenom: "Karim", nom: "Alaoui", email: "karim@lendo.ma", motDePasse: "karim123", telephone: "0600000005", ville: "Tanger", role: "locataire", demandeProprietaire: true },
];

export const reservationsDeBase = [
  { id: 1, produitId: 1, locataire: "aya@lendo.ma", dateDebut: "2026-12-14", dateFin: "2026-12-16", prixTotal: 960, statut: "en_attente" },
  { id: 2, produitId: 2, locataire: "aya@lendo.ma", dateDebut: "2026-12-05", dateFin: "2026-12-06", prixTotal: 170, statut: "acceptee" },
  { id: 3, produitId: 5, locataire: "karim@lendo.ma", dateDebut: "2026-12-20", dateFin: "2026-12-23", prixTotal: 440, statut: "en_attente" },
  { id: 4, produitId: 3, locataire: "karim@lendo.ma", dateDebut: "2026-11-20", dateFin: "2026-11-22", prixTotal: 420, statut: "terminee" },
  { id: 5, produitId: 6, locataire: "aya@lendo.ma", dateDebut: "2026-11-10", dateFin: "2026-11-11", prixTotal: 380, statut: "refusee" },
];

export const signalementsDeBase = [
  { id: 1, produitId: 7, raison: "La photo ne correspond pas à l'objet.", signalePar: "aya@lendo.ma" },
  { id: 2, produitId: 12, raison: "Prix anormalement élevé.", signalePar: "karim@lendo.ma" },
];

export function lire(cle, donneesDeBase) {
  const saved = localStorage.getItem(cle);
  if (saved) {
    return JSON.parse(saved);
  }
  return donneesDeBase;
}

export function sauvegarder(cle, donnees) {
  localStorage.setItem(cle, JSON.stringify(donnees));
}

export function utilisateurConnecte() {
  const email = localStorage.getItem("connecte");
  const users = lire("users", usersDeBase);
  const user = users.find((u) => u.email === email);
  if (user && !user.bloque) {
    return user;
  }
  return null;
}

export function produitVisible(produit) {
  return !produit.bloque && produit.statut !== "en_attente" && produit.statut !== "refuse";
}

export function nouvelId() {
  return Date.now();
}
