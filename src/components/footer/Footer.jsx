import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import Icon from "../Icon/Icon";

const colonnes = [
  {
    titre: "footerDiscover",
    liens: [
      { texte: "footerExplore", lien: "/explorer" },
      { texte: "footerHow", lien: "/" },
      { texte: "footerBecomeOwner", lien: "/dashboard" },
    ],
  },
  {
    titre: "footerHelp",
    liens: [
      { texte: "footerHelpCenter", lien: "/contact" },
      { texte: "footerSafety", lien: "/contact" },
      { texte: "footerContact", lien: "/contact" },
    ],
  },
  {
    titre: "footerAbout",
    liens: [
      { texte: "footerMission", lien: "/" },
      { texte: "footerImpact", lien: "/" },
      { texte: "footerTerms", lien: "/contact" },
    ],
  },
];

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="footer">

      <div className="footer-top">
        <div className="footer-brand">
          <Link to="/" className="logo">
            <span className="footer-logo-icon">
              <Icon name="leaf" />
            </span>
            <strong className="logo-name">
              Lend<span>o</span>
            </strong>
          </Link>
          <p>{t("footerText")}</p>
        </div>

        {colonnes.map((colonne) => (
          <div key={colonne.titre} className="footer-column">
            <h3>{t(colonne.titre)}</h3>
            {colonne.liens.map((l) => (
              <Link key={l.texte} to={l.lien} onClick={() => window.scrollTo(0, 0)}>{t(l.texte)}</Link>
            ))}
          </div>
        ))}
      </div>

      <div className="footer-bottom">
        <span>© 2026 Lendo. {t("footerRights")}</span>
        <span>{t("footerMade")}</span>
      </div>

    </footer>
  );
}
