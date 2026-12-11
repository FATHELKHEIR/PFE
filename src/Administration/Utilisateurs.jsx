import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function Utilisateurs({ users, bloquerUser, supprimerUser }) {
  const { t } = useTranslation();
  const [role, setRole] = useState("tous");

  let liste = users;
  if (role !== "tous") {
    liste = users.filter((u) => u.role === role);
  }

  return (
    <section className="box">

      <div className="box-head">
        <h2>{t("allUsers")} ({liste.length})</h2>
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="tous">{t("allRoles")}</option>
          <option value="locataire">{t("locataire")}</option>
          <option value="proprietaire">{t("proprietaire")}</option>
          <option value="admin">{t("admin")}</option>
        </select>
      </div>

      {liste.length === 0 && <p className="empty">{t("noUsers")}</p>}

      {liste.map((u) => (
        <div key={u.email} className="booking">
          <span className="avatar">{u.prenom[0]}{u.nom[0]}</span>

          <div className="booking-info">
            <strong>{u.prenom} {u.nom}</strong>
            <p>{u.email} · {u.telephone} · {u.ville}</p>
          </div>

          <span className={"role-badge " + u.role}>{t(u.role)}</span>
          <span className={u.bloque ? "status refusee" : "status acceptee"}>
            {u.bloque ? t("blocked") : t("active")}
          </span>

          {u.role !== "admin" && (
            <div className="booking-actions">
              <button className="refuse" onClick={() => bloquerUser(u.email)}>
                {u.bloque ? t("unblock") : t("block")}
              </button>
              <button className="delete" onClick={() => supprimerUser(u.email)}>
                {t("delete")}
              </button>
            </div>
          )}
        </div>
      ))}

    </section>
  );
}
