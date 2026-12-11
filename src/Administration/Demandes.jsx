import { useTranslation } from "react-i18next";

export default function Demandes({ users, repondreDemande }) {
  const { t } = useTranslation();

  const demandes = users.filter((u) => u.demandeProprietaire);

  return (
    <section className="box">
      <h2>{t("ownerRequests")}</h2>

      {demandes.length === 0 && <p className="empty">{t("noRequests")}</p>}

      {demandes.map((u) => (
        <div key={u.email} className="booking">
          <span className="avatar">{u.prenom[0]}{u.nom[0]}</span>

          <div className="booking-info">
            <strong>{u.prenom} {u.nom}</strong>
            <p>{u.email} · {u.ville}</p>
          </div>

          <div className="booking-actions">
            <button className="accept" onClick={() => repondreDemande(u.email, true)}>
              {t("approve")}
            </button>
            <button className="refuse" onClick={() => repondreDemande(u.email, false)}>
              {t("refuse")}
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}
