import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { lire, sauvegarder, usersDeBase, reservationsDeBase, signalementsDeBase, produitsDeBase } from "../database";
import Stats from "./Stats";
import Demandes from "./Demandes";
import AnnoncesEnAttente from "./AnnoncesEnAttente";
import Signials from "./Signials";
import Utilisateurs from "./Utilisateurs";
import Annonces from "./Annonces";
import Locations from "./Locations";

const onglets = [
  { id: "apercu", texte: "tabOverview" },
  { id: "utilisateurs", texte: "tabUsers" },
  { id: "annonces", texte: "tabProducts" },
  { id: "locations", texte: "tabBookings" },
];

export default function Administration({ user }) {
  const { t } = useTranslation();
  const [onglet, setOnglet] = useState("apercu");
  const [users, setUsers] = useState(lire("users", usersDeBase));
  const [produits, setProduits] = useState(lire("produits", produitsDeBase));
  const [reservations, setReservations] = useState(lire("reservations", reservationsDeBase));
  const [signalements, setSignalements] = useState(lire("signalements", signalementsDeBase));

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (user.role !== "admin") {
    return <Navigate to="/dashboard" />;
  }

  function changerUsers(nouveaux) {
    setUsers(nouveaux);
    sauvegarder("users", nouveaux);
  }

  function changerProduits(nouveaux) {
    setProduits(nouveaux);
    sauvegarder("produits", nouveaux);
  }

  function changerReservations(nouvelles) {
    setReservations(nouvelles);
    sauvegarder("reservations", nouvelles);
  }

  function changerSignalements(nouveaux) {
    setSignalements(nouveaux);
    sauvegarder("signalements", nouveaux);
  }

  function repondreDemande(email, accepte) {
    const nouveaux = users.map((u) => {
      if (u.email !== email) {
        return u;
      }
      if (accepte) {
        return { ...u, role: "proprietaire", demandeProprietaire: false };
      }
      return { ...u, demandeProprietaire: false };
    });
    changerUsers(nouveaux);
  }

  function bloquerUser(email) {
    changerUsers(users.map((u) => (u.email === email ? { ...u, bloque: !u.bloque } : u)));
  }

  function supprimerUser(email) {
    if (!window.confirm(t("confirmDeleteUser"))) {
      return;
    }

    const produitsRestants = produits.filter((p) => p.proprietaire !== email);
    const idsRestants = produitsRestants.map((p) => p.id);

    changerUsers(users.filter((u) => u.email !== email));
    changerProduits(produitsRestants);
    changerReservations(reservations.filter((r) => r.locataire !== email && idsRestants.includes(r.produitId)));
    changerSignalements(signalements.filter((s) => idsRestants.includes(s.produitId)));
  }

  function validerProduit(id, accepte) {
    changerProduits(produits.map((p) => (p.id === id ? { ...p, statut: accepte ? "publie" : "refuse" } : p)));
  }

  function annulerReservation(id) {
    changerReservations(reservations.map((r) => (r.id === id ? { ...r, statut: "annulee" } : r)));
  }

  function bloquerProduit(id) {
    changerProduits(produits.map((p) => (p.id === id ? { ...p, bloque: !p.bloque } : p)));
  }

  function supprimerProduit(id) {
    if (!window.confirm(t("confirmDeleteProduct"))) {
      return;
    }

    changerProduits(produits.filter((p) => p.id !== id));
    changerReservations(reservations.filter((r) => r.produitId !== id));
    changerSignalements(signalements.filter((s) => s.produitId !== id));
  }

  function traiterSignalement(id) {
    changerSignalements(signalements.filter((s) => s.id !== id));
  }

  return (
    <main className="dashboard">

      <p className="section-small">{t("adminSpace")}</p>
      <h1>{t("adminTitle")}</h1>

      <div className="admin-tabs">
        {onglets.map((o) => (
          <button
            key={o.id}
            className={onglet === o.id ? "active" : ""}
            onClick={() => setOnglet(o.id)}
          >
            {t(o.texte)}
          </button>
        ))}
      </div>

      {onglet === "apercu" && (
        <>
          <Stats users={users} produits={produits} reservations={reservations} signalements={signalements} />
          <AnnoncesEnAttente produits={produits} users={users} validerProduit={validerProduit} />
          <Demandes users={users} repondreDemande={repondreDemande} />
          <Signials
            signalements={signalements}
            produits={produits}
            traiterSignalement={traiterSignalement}
            bloquerProduit={bloquerProduit}
          />
        </>
      )}

      {onglet === "utilisateurs" && (
        <Utilisateurs users={users} bloquerUser={bloquerUser} supprimerUser={supprimerUser} />
      )}

      {onglet === "annonces" && (
        <Annonces
          produits={produits}
          users={users}
          bloquerProduit={bloquerProduit}
          supprimerProduit={supprimerProduit}
          validerProduit={validerProduit}
        />
      )}

      {onglet === "locations" && (
        <Locations
          reservations={reservations}
          produits={produits}
          users={users}
          annulerReservation={annulerReservation}
        />
      )}

    </main>
  );
}
