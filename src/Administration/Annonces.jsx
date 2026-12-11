import { useTranslation } from "react-i18next";

export default function Annonces({ produits, users, bloquerProduit, supprimerProduit }) {
  const { t } = useTranslation();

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
            <span className={p.bloque ? "status refusee" : "status acceptee"}>
              {p.bloque ? t("productBlocked") : t("published")}
            </span>

            <div className="booking-actions">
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
