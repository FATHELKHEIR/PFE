import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { lire, produitsDeBase } from "../database";

export default function MesProduits({ user }) {
  const { t } = useTranslation();

  const produits = lire("produits", produitsDeBase);
  const mesProduits = produits.filter((p) => p.proprietaire === user.email);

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
          <span className={p.bloque ? "status refusee" : "status acceptee"}>
            {p.bloque ? t("blockedByAdmin") : t("published")}
          </span>

          {!p.bloque && (
            <Link to={"/produit/" + p.id} className="see-link">{t("see")}</Link>
          )}
        </div>
      ))}
    </section>
  );
}
