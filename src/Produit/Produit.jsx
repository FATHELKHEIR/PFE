import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { lire, sauvegarder, usersDeBase, reservationsDeBase, produitsDeBase } from "../database";
import Icon from "../components/Icon/Icon";

const aujourdhui = new Date().toISOString().slice(0, 10);

export default function Produit({ user }) {
  const { t } = useTranslation();
  const { id } = useParams();
  const [dateDebut, setDateDebut] = useState("");
  const [dateFin, setDateFin] = useState("");
  const [erreur, setErreur] = useState("");
  const [envoye, setEnvoye] = useState(false);

  const produits = lire("produits", produitsDeBase);
  const produit = produits.find((p) => p.id === Number(id));

  if (!produit || produit.bloque) {
    return (
      <main className="dashboard">
        <p className="empty">{t("productNotFound")}</p>
      </main>
    );
  }

  const users = lire("users", usersDeBase);
  const proprietaire = users.find((u) => u.email === produit.proprietaire);

  let jours = 0;
  if (dateDebut && dateFin && dateFin >= dateDebut) {
    jours = (new Date(dateFin) - new Date(dateDebut)) / (1000 * 60 * 60 * 24) + 1;
  }
  const total = jours * produit.prix;

  function reserver(e) {
    e.preventDefault();

    if (dateDebut < aujourdhui) {
      setErreur("pastDate");
      return;
    }

    if (dateFin < dateDebut) {
      setErreur("wrongDates");
      return;
    }

    const reservations = lire("reservations", reservationsDeBase);
    const nouvelle = {
      id: Date.now(),
      produitId: produit.id,
      locataire: user.email,
      dateDebut: dateDebut,
      dateFin: dateFin,
      prixTotal: total,
      statut: "en_attente",
    };

    sauvegarder("reservations", [...reservations, nouvelle]);
    setErreur("");
    setEnvoye(true);
  }

  return (
    <main className="product-page">

      <Link to="/explorer" className="back">{t("back")}</Link>

      <div className="product-layout">

        <div>
          <img className="product-photo" src={produit.image} alt={produit.titre} />

          <p className="section-small">{produit.categorie}</p>
          <h1>{produit.titre}</h1>

          <div className="product-details">
            <span><Icon name="pin" size={16} /> {produit.ville}</span>
            <span className="rating"><Icon name="star" size={16} /> {produit.note > 0 ? produit.note : t("new")}</span>
          </div>

          {proprietaire && (
            <div className="product-owner">
              <span className="avatar">{proprietaire.prenom[0]}{proprietaire.nom[0]}</span>
              <div>
                <small>{t("ownedBy")}</small>
                <strong>{proprietaire.prenom} {proprietaire.nom}</strong>
              </div>
            </div>
          )}
        </div>

        <aside className="booking-box">
          <p className="product-price">
            <strong>{produit.prix} MAD</strong> {t("perDay")}
          </p>

          {!user && (
            <Link to="/login" className="submit book-link">{t("loginToBook")}</Link>
          )}

          {user && user.role !== "locataire" && (
            <p className="empty">{t("rentersOnly")}</p>
          )}

          {user && user.role === "locataire" && envoye && (
            <div className="book-success">
              <p>{t("bookSuccess")}</p>
              <Link to="/dashboard">{t("seeBookings")}</Link>
            </div>
          )}

          {user && user.role === "locataire" && !envoye && (
            <form onSubmit={reserver}>
              <label>{t("startDate")}</label>
              <input
                type="date"
                min={aujourdhui}
                value={dateDebut}
                onChange={(e) => setDateDebut(e.target.value)}
                required
              />

              <label>{t("endDate")}</label>
              <input
                type="date"
                min={dateDebut || aujourdhui}
                value={dateFin}
                onChange={(e) => setDateFin(e.target.value)}
                required
              />

              {jours > 0 && (
                <div className="book-total">
                  <span>{produit.prix} MAD × {jours} {t("days")}</span>
                  <strong>{total} MAD</strong>
                </div>
              )}

              {erreur && <p className="error">{t(erreur)}</p>}

              <button className="submit">{t("bookButton")}</button>
            </form>
          )}
        </aside>

      </div>
    </main>
  );
}
