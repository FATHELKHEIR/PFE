import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { lire, sauvegarder, produitsDeBase, reservationsDeBase } from "../database";

export default function MesProduits({ user, modifier }) {
  const { t } = useTranslation();
  const [produits, setProduits] = useState(lire("produits", produitsDeBase));

  const mesProduits = produits.filter((p) => p.proprietaire === user.email);

  function supprimer(id) {
    if (!window.confirm(t("confirmDeleteProduct"))) {
      return;
    }

    const restants = produits.filter((p) => p.id !== id);
    setProduits(restants);
    sauvegarder("produits", restants);

    const reservations = lire("reservations", reservationsDeBase);
    sauvegarder("reservations", reservations.filter((r) => r.produitId !== id));
  }

  function statut(p) {
    if (p.bloque) {
      return { classe: "refusee", texte: "blockedByAdmin" };
    }
    if (p.statut === "en_attente") {
      return { classe: "en_attente", texte: "waitingApproval" };
    }
    if (p.statut === "refuse") {
      return { classe: "refusee", texte: "productRefused" };
    }
    return { classe: "acceptee", texte: "published" };
  }

  return (
    <section className="box">
      <h2>{t("statProducts")} ({mesProduits.length})</h2>

      {mesProduits.length === 0 && <p className="empty">{t("noMyProducts")}</p>}

      {mesProduits.map((p) => (
        <div key={p.id} className="booking">
          <img src={p.image} alt={p.titre} />

          <div className="booking-info">
            <strong>{p.titre}</strong>
            <p>{p.categorie} · {p.ville}</p>
          </div>

          <strong className="booking-price">{p.prix} MAD</strong>
          <span className={"status " + statut(p).classe}>{t(statut(p).texte)}</span>

          <div className="booking-actions">
            <Link to={"/produit/" + p.id} className="see-link">{t("see")}</Link>
            <button className="light" onClick={() => modifier(p)}>{t("edit")}</button>
            <button className="delete" onClick={() => supprimer(p.id)}>{t("delete")}</button>
          </div>
        </div>
      ))}
    </section>
  );
}
