import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Annonces({ produits, users, bloquerProduit, supprimerProduit, validerProduit }) {
  const { t } = useTranslation();

  function statut(p) {
    if (p.bloque) {
      return { classe: "refusee", texte: "productBlocked" };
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
      <h2>{t("allProducts")} ({produits.length})</h2>

      {produits.length === 0 && <p className="empty">{t("noProducts")}</p>}

      {produits.map((p) => {
        const proprietaire = users.find((u) => u.email === p.proprietaire);

        return (
          <div key={p.id} className="booking">
            <img src={p.image} alt={p.titre} />

            <div className="booking-info">
              <strong>{p.titre}</strong>
              <p>{p.categorie} · {p.ville}</p>
              {proprietaire && (
                <p>{t("ownedBy")} {proprietaire.prenom} {proprietaire.nom}</p>
              )}
            </div>

            <strong className="booking-price">{p.prix} MAD</strong>
            <span className={"status " + statut(p).classe}>{t(statut(p).texte)}</span>

            <div className="booking-actions">
              <Link to={"/produit/" + p.id} className="see-link">{t("see")}</Link>
              {p.statut === "en_attente" && (
                <button className="accept" onClick={() => validerProduit(p.id, true)}>{t("approve")}</button>
              )}
              <button className="refuse" onClick={() => bloquerProduit(p.id)}>
                {p.bloque ? t("unblock") : t("block")}
              </button>
              <button className="delete" onClick={() => supprimerProduit(p.id)}>
                {t("delete")}
              </button>
            </div>
          </div>
        );
      })}
    </section>
  );
}
