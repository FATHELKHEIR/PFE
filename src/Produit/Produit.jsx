import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { lire, sauvegarder, usersDeBase, reservationsDeBase, produitsDeBase, signalementsDeBase, produitVisible, nouvelId } from "../database";
import Icon from "../components/Icon/Icon";

const aujourdhui = new Date().toISOString().slice(0, 10);

export default function Produit({ user }) {
  const { t } = useTranslation();
  const { id } = useParams();
  const [dateDebut, setDateDebut] = useState("");
  const [dateFin, setDateFin] = useState("");
  const [erreur, setErreur] = useState("");
  const [envoye, setEnvoye] = useState(false);
  const [signaler, setSignaler] = useState(false);
  const [raison, setRaison] = useState("");
  const [signale, setSignale] = useState(false);

  const produits = lire("produits", produitsDeBase);
  const produit = produits.find((p) => p.id === Number(id));

  const monProduit = user && produit && user.email === produit.proprietaire;
  const admin = user && user.role === "admin";

  if (!produit || (!produitVisible(produit) && !monProduit && !admin)) {
    return (
      <main className="dashboard">
        <p className="empty">{t("productNotFound")}</p>
      </main>
    );
  }

  const users = lire("users", usersDeBase);
  const proprietaire = users.find((u) => u.email === produit.proprietaire);
  const peutReserver = user && !monProduit && !admin;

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

    const occupe = reservations.find((r) =>
      r.produitId === produit.id &&
      r.statut === "acceptee" &&
      dateDebut <= r.dateFin &&
      dateFin >= r.dateDebut
    );

    if (occupe) {
      setErreur("datesTaken");
      return;
    }

    const nouvelle = {
      id: nouvelId(),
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

  function envoyerSignalement(e) {
    e.preventDefault();

    const signalements = lire("signalements", signalementsDeBase);
    const nouveau = {
      id: nouvelId(),
      produitId: produit.id,
      raison: raison,
      signalePar: user.email,
    };

    sauvegarder("signalements", [...signalements, nouveau]);
    setSignaler(false);
    setSignale(true);
  }

  return (
    <main className="product-page">

      <Link to="/explorer" className="back">{t("back")}</Link>

      {!produitVisible(produit) && (
        <p className="owner-box waiting">
          {produit.bloque ? t("blockedByAdmin") : produit.statut === "refuse" ? t("productRefused") : t("waitingApproval")}
        </p>
      )}

      <div className="product-layout">

        <div>
          <img className="product-photo" src={produit.image} alt={produit.titre} />

          <p className="section-small">{produit.categorie}</p>
          <h1>{produit.titre}</h1>

          <div className="product-details">
            <span><Icon name="pin" size={16} /> {produit.ville}</span>
            <span className="rating"><Icon name="star" size={16} /> {produit.note > 0 ? produit.note : t("new")}</span>
          </div>

          {produit.description && <p className="product-description">{produit.description}</p>}

          {proprietaire && (
            <div className="product-owner">
              <span className="avatar">{proprietaire.prenom[0]}{proprietaire.nom[0]}</span>
              <div>
                <small>{t("ownedBy")}</small>
                <strong>{proprietaire.prenom} {proprietaire.nom}</strong>
              </div>
            </div>
          )}

          {peutReserver && !signaler && !signale && (
            <button className="report-link" onClick={() => setSignaler(true)}>
              {t("reportProduct")}
            </button>
          )}

          {signale && <p className="success">{t("reportSent")}</p>}

          {signaler && (
            <form className="report-form" onSubmit={envoyerSignalement}>
              <label>{t("reportReason")}</label>
              <textarea
                rows="3"
                value={raison}
                onChange={(e) => setRaison(e.target.value)}
                required
              />
              <div className="booking-actions">
                <button className="refuse">{t("send")}</button>
                <button type="button" className="light" onClick={() => setSignaler(false)}>{t("cancel")}</button>
              </div>
            </form>
          )}
        </div>

        <aside className="booking-box">
          <p className="product-price">
            <strong>{produit.prix} MAD</strong> {t("perDay")}
          </p>

          {monProduit && <p className="empty">{t("yourProduct")}</p>}

          {admin && <p className="empty">{t("adminNoBook")}</p>}

          {envoye && (
            <div className="book-success">
              <p>{t("bookSuccess")}</p>
              <Link to="/dashboard">{t("seeBookings")}</Link>
            </div>
          )}

          {!monProduit && !admin && !envoye && produitVisible(produit) && (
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

              {user ? (
                <button className="submit">{t("bookButton")}</button>
              ) : (
                <Link to="/login" className="submit book-link">{t("loginToBook")}</Link>
              )}
            </form>
          )}
        </aside>

      </div>
    </main>
  );
}
