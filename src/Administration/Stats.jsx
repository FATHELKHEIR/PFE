import { useTranslation } from "react-i18next";

export default function Stats({ users, produits, reservations, signalements }) {
  const { t } = useTranslation();

  const proprietaires = users.filter((u) => u.role === "proprietaire").length;
  const demandes = users.filter((u) => u.demandeProprietaire).length;
  const annoncesEnAttente = produits.filter((p) => p.statut === "en_attente").length;

  return (
    <div className="stats">

      <div className="stat-card">
        <span>{t("statUsers")}</span>
        <strong>{users.length}</strong>
      </div>

      <div className="stat-card">
        <span>{t("statOwners")}</span>
        <strong>{proprietaires}</strong>
      </div>

      <div className="stat-card">
        <span>{t("statOwnerRequests")}</span>
        <strong>{demandes}</strong>
      </div>

      <div className="stat-card">
        <span>{t("tabProducts")}</span>
        <strong>{produits.length}</strong>
      </div>

      <div className="stat-card">
        <span>{t("pendingProducts")}</span>
        <strong>{annoncesEnAttente}</strong>
      </div>

      <div className="stat-card">
        <span>{t("statAllBookings")}</span>
        <strong>{reservations.length}</strong>
      </div>

      <div className="stat-card">
        <span>{t("statReports")}</span>
        <strong>{signalements.length}</strong>
      </div>

    </div>
  );
}
