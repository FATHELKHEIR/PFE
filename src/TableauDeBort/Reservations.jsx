import { useTranslation } from "react-i18next";
import { lire, usersDeBase, produitsDeBase } from "../database";

export default function Reservations({ reservations, proprietaire, changerStatut }) {
  const { t } = useTranslation();
  const users = lire("users", usersDeBase);
  const produits = lire("produits", produitsDeBase);

  return (
    <section className="box">
      <h2>{proprietaire ? t("requestsReceived") : t("myBookings")}</h2>

      {reservations.length === 0 && <p className="empty">{t("noBookings")}</p>}

      {reservations.map((r) => {
        const produit = produits.find((p) => p.id === r.produitId);
        const locataire = users.find((u) => u.email === r.locataire);

        if (!produit) {
          return null;
        }

        return (
          <div key={r.id} className="booking">
            <img src={produit.image} alt={produit.titre} />

            <div className="booking-info">
              <strong>{produit.titre}</strong>
              <p dir="ltr">{r.dateDebut} - {r.dateFin}</p>
              {proprietaire && locataire && (
                <p>{t("rentedBy")} {locataire.prenom} {locataire.nom}</p>
              )}
            </div>

            <strong className="booking-price">{r.prixTotal} MAD</strong>
            <span className={"status " + r.statut}>{t(r.statut)}</span>

            {proprietaire && r.statut === "en_attente" && (
              <div className="booking-actions">
                <button className="accept" onClick={() => changerStatut(r.id, "acceptee")}>
                  {t("accept")}
                </button>
                <button className="refuse" onClick={() => changerStatut(r.id, "refusee")}>
                  {t("refuse")}
                </button>
              </div>
            )}

            {proprietaire && r.statut === "acceptee" && (
              <div className="booking-actions">
                <button className="accept" onClick={() => changerStatut(r.id, "terminee")}>
                  {t("markFinished")}
                </button>
              </div>
            )}

            {!proprietaire && r.statut === "en_attente" && (
              <div className="booking-actions">
                <button className="refuse" onClick={() => changerStatut(r.id, "annulee")}>
                  {t("cancel")}
                </button>
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}
