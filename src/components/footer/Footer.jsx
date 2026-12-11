import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import Icon from "../Icon/Icon";

const colonnes = [
  { titre: "footerDiscover", liens: ["footerExplore", "footerHow", "footerBecomeOwner"] },
  { titre: "footerHelp", liens: ["footerHelpCenter", "footerSafety", "footerContact"] },
  { titre: "footerAbout", liens: ["footerMission", "footerImpact", "footerTerms"] },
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
            {colonne.liens.map((lien) => (
              <p key={lien}>{t(lien)}</p>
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
