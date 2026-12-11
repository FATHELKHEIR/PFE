import { useTranslation } from "react-i18next";
import { lire, produitsDeBase } from "../database";

export default function Statistics({ reservations, proprietaire, user }) {
  const { t } = useTranslation();

  const enAttente = reservations.filter((r) => r.statut === "en_attente").length;
  const produits = lire("produits", produitsDeBase);
  const mesProduits = produits.filter((p) => p.proprietaire === user.email).length;

  let total = 0;
  reservations.forEach((r) => {
    if (r.statut === "acceptee" || r.statut === "terminee") {
      total = total + r.prixTotal;
    }
  });

  return (
    <div className="stats">

      {proprietaire && (
        <div className="stat-card">
          <span>{t("statProducts")}</span>
          <strong>{mesProduits}</strong>
        </div>
      )}

      <div className="stat-card">
        <span>{proprietaire ? t("statRequests") : t("statBookings")}</span>
        <strong>{reservations.length}</strong>
      </div>

      <div className="stat-card">
        <span>{t("en_attente")}</span>
        <strong>{enAttente}</strong>
      </div>

      <div className="stat-card">
        <span>{proprietaire ? t("statEarned") : t("statSpent")}</span>
        <strong>{total} MAD</strong>
      </div>

    </div>
  );
}
