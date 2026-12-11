import Icon from "../Icon/Icon";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Navbar({ user, setUser }) {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  function changeLanguage(language) {
    i18n.changeLanguage(language);
    localStorage.setItem("language", language);
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = language;
  }

  function logout() {
    localStorage.removeItem("connecte");
    setUser(null);
    navigate("/login");
  }

  return (
    <header className="navbar">

      <Link to="/" className="logo">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#0F9D82] text-white">
          <Icon name="leaf" />
        </span>

        <strong className="logo-name">
          Lend<span>o</span>
        </strong>
      </Link>

      <nav>
        <NavLink to="/" end>{t("navHome")}</NavLink>
        <NavLink to="/explorer">{t("navExplore")}</NavLink>
        {user && user.role !== "admin" && (
          <NavLink to="/dashboard">{t("navDashboard")}</NavLink>
        )}
        {user && user.role === "admin" && (
          <NavLink to="/admin">{t("navAdmin")}</NavLink>
        )}
      </nav>

      <div className="nav-right">
        <div className="languages">
          <button
            className={i18n.language === "fr" ? "active" : ""}
            onClick={() => changeLanguage("fr")}
          >
            FR
          </button>
          <button
            className={i18n.language === "ar" ? "active" : ""}
            onClick={() => changeLanguage("ar")}
          >
            AR
          </button>
        </div>

        {user ? (
          <>
            <div className="nav-user">
              <span className="avatar">
                {user.prenom[0]}{user.nom[0]}
              </span>
              <div>
                <strong>{user.prenom} {user.nom}</strong>
                <small>{t(user.role)}</small>
              </div>
            </div>
            <button className="logout" onClick={logout} title={t("logout")}>
              <Icon name="logout" size={18} />
            </button>
          </>
        ) : (
          <Link to="/login" className="nav-login">{t("login")}</Link>
        )}
      </div>

    </header>
  );
}
