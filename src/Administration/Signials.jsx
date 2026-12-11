import { useTranslation } from "react-i18next";
import { produits } from "../data";

export default function Signials({ signalements, traiterSignalement }) {
  const { t } = useTranslation();

  return (
    <section className="box">
      <h2>{t("reports")}</h2>

      {signalements.length === 0 && <p className="empty">{t("noReports")}</p>}

      {signalements.map((s) => {
        const produit = produits.find((p) => p.id === s.produitId);

        return (
          <div key={s.id} className="booking">
            <img src={produit.image} alt={produit.titre} />

            <div className="booking-info">
              <strong>{produit.titre}</strong>
              <p>{s.raison}</p>
              <p>{t("reportedBy")} {s.signalePar}</p>
            </div>

            <div className="booking-actions">
              <button className="accept" onClick={() => traiterSignalement(s.id)}>
                {t("markDone")}
              </button>
            </div>
          </div>
        );
      })}
    </section>
  );
}
