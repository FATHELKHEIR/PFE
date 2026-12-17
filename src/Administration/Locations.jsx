import { useTranslation } from "react-i18next";

export default function Locations({ reservations, produits, users, annulerReservation }) {
  const { t } = useTranslation();

  return (
    <section className="box">
      <h2>{t("allBookings")} ({reservations.length})</h2>

      {reservations.length === 0 && <p className="empty">{t("noBookings")}</p>}

      {reservations.map((r) => {
        const produit = produits.find((p) => p.id === r.produitId);
        const locataire = users.find((u) => u.email === r.locataire);

        if (!produit) {
          return null;
        }

        const proprietaire = users.find((u) => u.email === produit.proprietaire);

        return (
          <div key={r.id} className="booking">
            <img src={produit.image} alt={produit.titre} />

            <div className="booking-info">
              <strong>{produit.titre}</strong>
              <p dir="ltr">{r.dateDebut} - {r.dateFin}</p>
              {locataire && <p>{t("rentedBy")} {locataire.prenom} {locataire.nom}</p>}
              {proprietaire && <p>{t("ownedBy")} {proprietaire.prenom} {proprietaire.nom}</p>}
            </div>

            <strong className="booking-price">{r.prixTotal} MAD</strong>
            <span className={"status " + r.statut}>{t(r.statut)}</span>

            {(r.statut === "en_attente" || r.statut === "acceptee") && (
              <div className="booking-actions">
                <button className="refuse" onClick={() => annulerReservation(r.id)}>{t("cancel")}</button>
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}
