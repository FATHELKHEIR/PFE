 import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { lire, sauvegarder, usersDeBase, reservationsDeBase, produitsDeBase } from "../database";
import Statistics from "./Statistics";
import Reservations from "./Reservations";
import MesProduits from "./MesProduits";
import AjouterProduit from "./AjouterProduit";
import Profil from "./Profil";

const ongletsProprietaire = [
  { id: "demandes", texte: "statRequests" },
  { id: "annonces", texte: "statProducts" },
  { id: "ajouter", texte: "tabAddProduct" },
  { id: "locations", texte: "myBookings" },
  { id: "profil", texte: "tabProfile" },
];

const ongletsLocataire = [
  { id: "locations", texte: "myBookings" },
  { id: "profil", texte: "tabProfile" },
];

export default function TableauDeBort({ user, setUser }) {
  const { t } = useTranslation();
  const [reservations, setReservations] = useState(lire("reservations", reservationsDeBase));
  const [onglet, setOnglet] = useState(user && user.role === "proprietaire" ? "demandes" : "locations");
  const [message, setMessage] = useState("");
  const [produitAModifier, setProduitAModifier] = useState(null);

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (user.role === "admin") {
    return <Navigate to="/admin" />;
  }

  const proprietaire = user.role === "proprietaire";
  const onglets = proprietaire ? ongletsProprietaire : ongletsLocataire;
  const produits = lire("produits", produitsDeBase);

  const demandesRecues = reservations.filter((r) => {
    const produit = produits.find((p) => p.id === r.produitId);
    return produit && produit.proprietaire === user.email;
  });

  const mesLocations = reservations.filter((r) => r.locataire === user.email);

  function changerStatut(id, statut) {
    const nouvelles = reservations.map((r) => (r.id === id ? { ...r, statut: statut } : r));
    setReservations(nouvelles);
    sauvegarder("reservations", nouvelles);
  }

  function devenirProprietaire() {
    const users = lire("users", usersDeBase);
    const nouveaux = users.map((u) => (u.email === user.email ? { ...u, demandeProprietaire: true } : u));
    sauvegarder("users", nouveaux);
    setUser({ ...user, demandeProprietaire: true });
  }

  function changerOnglet(id) {
    setOnglet(id);
    setMessage("");
    setProduitAModifier(null);
  }

  function modifier(produit) {
    setProduitAModifier(produit);
    setOnglet("ajouter");
    setMessage("");
  }

  function apresAjout(modifie) {
    setProduitAModifier(null);
    setOnglet("annonces");
    setMessage(modifie ? "productUpdated" : "productAdded");
  }

  return (
    <main className="dashboard">

      <p className="section-small">{proprietaire ? t("ownerSpace") : t("renterSpace")}</p>
      <h1>{t("hello")} {user.prenom}</h1>

      {!proprietaire && !user.demandeProprietaire && (
        <div className="owner-box">
          <div>
            <strong>{t("becomeOwnerTitle")}</strong>
            <p>{t("becomeOwnerText")}</p>
          </div>
          <button onClick={devenirProprietaire}>{t("becomeOwnerButton")}</button>
        </div>
      )}

      {!proprietaire && user.demandeProprietaire && (
        <div className="owner-box waiting">
          <div>
            <strong>{t("requestSent")}</strong>
            <p>{t("requestSentText")}</p>
          </div>
        </div>
      )}

      <Statistics
        reservations={proprietaire ? demandesRecues : mesLocations}
        proprietaire={proprietaire}
        user={user}
      />

      <div className="admin-tabs">
        {onglets.map((o) => (
          <button
            key={o.id}
            className={onglet === o.id ? "active" : ""}
            onClick={() => changerOnglet(o.id)}
          >
            {t(o.texte)}
          </button>
        ))}
      </div>

      {message && <p className="success">{t(message)}</p>}

      {proprietaire && onglet === "demandes" && (
        <Reservations reservations={demandesRecues} proprietaire={true} changerStatut={changerStatut} />
      )}

      {onglet === "locations" && (
        <Reservations reservations={mesLocations} proprietaire={false} changerStatut={changerStatut} />
      )}

      {proprietaire && onglet === "annonces" && <MesProduits user={user} modifier={modifier} />}

      {proprietaire && onglet === "ajouter" && (
        <AjouterProduit
          key={produitAModifier ? produitAModifier.id : "nouveau"}
          user={user}
          produit={produitAModifier}
          apresAjout={apresAjout}
        />
      )}

      {onglet === "profil" && <Profil user={user} setUser={setUser} />}

    </main>
  );
}
