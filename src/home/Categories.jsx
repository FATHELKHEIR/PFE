import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import Icon from "../components/Icon/Icon";

const categories = [
  { texte: "catTools", icon: "tool", couleur: "#E6F6F2" },
  { texte: "catElectronics", icon: "camera", couleur: "#EEF1FF" },
  { texte: "catSport", icon: "bike", couleur: "#FFF3E1" },
  { texte: "catHome", icon: "home", couleur: "#F3ECFF" },
  { texte: "catTravel", icon: "case", couleur: "#E9F4FF" },
  { texte: "catParty", icon: "sparkles", couleur: "#FFF0F0" },
];

export default function Categories() {
  const { t } = useTranslation();

  return (
    <section className="section">
      <p className="section-small">{t("categoriesSmall")}</p>
      <h2 className="section-title">{t("categoriesTitle")}</h2>

      <div className="categories-list">
        {categories.map((categorie) => (
          <Link to="/explorer" key={categorie.texte} className="category-card">
            <span className="category-icon" style={{ background: categorie.couleur }}>
              <Icon name={categorie.icon} size={24} />
            </span>
            <strong>{t(categorie.texte)}</strong>
          </Link>
        ))}
      </div>
    </section>
  );
}
