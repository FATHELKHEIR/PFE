import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function AnnoncesEnAttente({ produits, users, validerProduit }) {
  const { t } = useTranslation();

  const enAttente = produits.filter((p) => p.statut === "en_attente");

  return (
    <section className="box">
      <h2>{t("pendingProducts")} ({enAttente.length})</h2>

      {enAttente.length === 0 && <p className="empty">{t("noPendingProducts")}</p>}

      {enAttente.map((p) => {
        const proprietaire = users.find((u) => u.email === p.proprietaire);

        return (
          <div key={p.id} className="booking">
            <img src={p.image} alt={p.titre} />

            <div className="booking-info">
              <strong>{p.titre}</strong>
              <p>{p.categorie} · {p.ville}</p>
              {proprietaire && <p>{t("ownedBy")} {proprietaire.prenom} {proprietaire.nom}</p>}
            </div>

            <strong className="booking-price">{p.prix} MAD</strong>

            <div className="booking-actions">
              <Link to={"/produit/" + p.id} className="see-link">{t("see")}</Link>
              <button className="accept" onClick={() => validerProduit(p.id, true)}>{t("approve")}</button>
              <button className="refuse" onClick={() => validerProduit(p.id, false)}>{t("refuse")}</button>
            </div>
          </div>
        );
      })}
    </section>
  );
}
