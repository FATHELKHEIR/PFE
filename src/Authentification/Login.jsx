import { useState } from "react";
import { useTranslation } from "react-i18next";
import Icon from "../components/Icon/Icon";
import { lire, sauvegarder, usersDeBase } from "../database";

const villes = ["Casablanca", "Rabat", "Marrakech", "Fès", "Tanger", "Agadir", "Meknès", "Oujda", "Kénitra", "Tétouan"];

export default function Login({ setUser }) {
  const [inscription, setInscription] = useState(false);
  const [prenom, setPrenom] = useState("");
  const [nom, setNom] = useState("");
  const [dateNaissance, setDateNaissance] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [ville, setVille] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [veutProposer, setVeutProposer] = useState(false);
  const [erreur, setErreur] = useState("");
  const { t, i18n } = useTranslation();

  function changerOnglet(valeur) {
    setInscription(valeur);
    setErreur("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    const users = lire("users", usersDeBase);

    if (!inscription) {
      const trouve = users.find((u) => u.email === email && u.motDePasse === password);
      if (!trouve) {
        setErreur("wrongLogin");
        return;
      }
      if (trouve.bloque) {
        setErreur("accountBlocked");
        return;
      }
      localStorage.setItem("connecte", trouve.email);
      setUser(trouve);
      return;
    }

    if (password !== confirmPassword) {
      setErreur("passwordMismatch");
      return;
    }

    if (users.find((u) => u.email === email)) {
      setErreur("emailTaken");
      return;
    }

    const nouveau = {
      id: Date.now(),
      prenom: prenom,
      nom: nom,
      dateNaissance: dateNaissance,
      email: email,
      telephone: telephone,
      ville: ville,
      motDePasse: password,
      role: "locataire",
      demandeProprietaire: veutProposer,
    };

    sauvegarder("users", [...users, nouveau]);
    localStorage.setItem("connecte", nouveau.email);
    setUser(nouveau);
  }

  return (
    <main className="content">

      <section className="left">

        <div className="brand">
          <div className="logo">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#0F9D82] text-white">
              <Icon name="leaf" />
            </span>

            <strong className="logo-name">
              Lend<span>o</span>
            </strong>
          </div>

          <p>{t("slogan")}</p>
        </div>

        <div className="message">
          <h3>{t("community")}</h3>

          <h1>
            {t("headline1")}
            <br />
            {t("headline2")}
          </h1>

          <p>{t("description")}</p>
        </div>

        <p className="members">{t("members")}</p>

      </section>

      <section className="right">

        <div className="login-box">

          <div className="tabs">

            <button
              className={!inscription ? "active" : ""}
              onClick={() => changerOnglet(false)}
            >
              {t("login")}
            </button>

            <button
              className={inscription ? "active" : ""}
              onClick={() => changerOnglet(true)}
            >
              {t("register")}
            </button>

          </div>

          <h1>
            {inscription ? t("createAccount") : t("welcomeBack")}
          </h1>

          <p className="subtitle">
            {inscription ? t("registerDescription") : t("loginDescription")}
          </p>

          <form onSubmit={handleSubmit}>

            {inscription && (
              <>
                <div className="row">
                  <div>
                    <label>{t("firstName")}</label>
                    <input type="text" value={prenom} onChange={(e) => setPrenom(e.target.value)} required />
                  </div>
                  <div>
                    <label>{t("lastName")}</label>
                    <input type="text" value={nom} onChange={(e) => setNom(e.target.value)} required />
                  </div>
                </div>

                <label>{t("dateOfBirth")}</label>
                <input type="date" value={dateNaissance} onChange={(e) => setDateNaissance(e.target.value)} required />
              </>
            )}

            <label>{t("email")}</label>

            <input
              type="email"
              dir="ltr"
              placeholder={t("emailPlaceholder")}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            {inscription && (
              <>
                <label>{t("phone")}</label>
                <input type="tel" dir="ltr" placeholder="06 12 34 56 78" value={telephone} onChange={(e) => setTelephone(e.target.value)} required />

                <label>{t("city")}</label>
                <select value={ville} onChange={(e) => setVille(e.target.value)} required>
                  <option value="" disabled>{t("chooseCity")}</option>
                  {villes.map((ville) => (
                    <option key={ville} value={ville}>{ville}</option>
                  ))}
                </select>
              </>
            )}

            <label>{t("password")}</label>

            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            {inscription && (
              <>
                <label>{t("confirmPassword")}</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />

                <label className="checkbox">
                  <input type="checkbox" checked={veutProposer} onChange={(e) => setVeutProposer(e.target.checked)} />
                  {t("wantToOwn")}
                </label>

                <label className="checkbox">
                  <input type="checkbox" required />
                  {t("acceptTerms")}
                </label>
              </>
            )}

            {!inscription && (
              <p className="forgot">
                {t("forgotPassword")}
              </p>
            )}

            {erreur && <p className="error">{t(erreur)}</p>}

            <button className="submit">
              {inscription ? t("register") : t("login")} {i18n.language === "ar" ? "←" : "→"}
            </button>

          </form>

        </div>

      </section>

    </main>
  );
}
