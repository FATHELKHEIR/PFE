import { useState } from "react";
import { useTranslation } from "react-i18next";
import { lire, sauvegarder, usersDeBase } from "../database";

const villes = ["Casablanca", "Rabat", "Marrakech", "Fès", "Tanger", "Agadir", "Meknès", "Oujda", "Kénitra", "Tétouan"];

export default function Profil({ user, setUser }) {
  const { t } = useTranslation();
  const [prenom, setPrenom] = useState(user.prenom);
  const [nom, setNom] = useState(user.nom);
  const [telephone, setTelephone] = useState(user.telephone || "");
  const [ville, setVille] = useState(user.ville || "");
  const [ancien, setAncien] = useState("");
  const [nouveau, setNouveau] = useState("");
  const [message, setMessage] = useState("");
  const [erreur, setErreur] = useState("");

  function enregistrer(e) {
    e.preventDefault();

    let motDePasse = user.motDePasse;

    if (nouveau) {
      if (ancien !== user.motDePasse) {
        setErreur("wrongOldPassword");
        setMessage("");
        return;
      }
      motDePasse = nouveau;
    }

    const modifie = { ...user, prenom: prenom, nom: nom, telephone: telephone, ville: ville, motDePasse: motDePasse };
    const users = lire("users", usersDeBase);
    sauvegarder("users", users.map((u) => (u.email === user.email ? modifie : u)));
    setUser(modifie);

    setAncien("");
    setNouveau("");
    setErreur("");
    setMessage("profileSaved");
  }

  return (
    <section className="box">
      <h2>{t("tabProfile")}</h2>

      {message && <p className="success">{t(message)}</p>}

      <form className="product-form" onSubmit={enregistrer}>

        <div>
          <label>{t("firstName")}</label>
          <input type="text" value={prenom} onChange={(e) => setPrenom(e.target.value)} required />
        </div>

        <div>
          <label>{t("lastName")}</label>
          <input type="text" value={nom} onChange={(e) => setNom(e.target.value)} required />
        </div>

        <div>
          <label>{t("email")}</label>
          <input type="email" dir="ltr" value={user.email} disabled />
        </div>

        <div>
          <label>{t("phone")}</label>
          <input type="tel" dir="ltr" value={telephone} onChange={(e) => setTelephone(e.target.value)} />
        </div>

        <div className="full">
          <label>{t("city")}</label>
          <select value={ville} onChange={(e) => setVille(e.target.value)}>
            <option value="" disabled>{t("chooseCity")}</option>
            {villes.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </div>

        <div>
          <label>{t("oldPassword")}</label>
          <input type="password" value={ancien} onChange={(e) => setAncien(e.target.value)} />
        </div>

        <div>
          <label>{t("newPassword")}</label>
          <input type="password" value={nouveau} onChange={(e) => setNouveau(e.target.value)} />
        </div>

        {erreur && <p className="error full">{t(erreur)}</p>}

        <button className="submit full">{t("saveChanges")}</button>

      </form>
    </section>
  );
}
