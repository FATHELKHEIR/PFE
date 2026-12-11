import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import Icon from "../components/Icon/Icon";

export default function Top() {
  const { t } = useTranslation();

  return (
    <section className="top">

      <div className="top-text">
        <p className="top-badge">
          <Icon name="leaf" size={15} /> {t("topBadge")}
        </p>

        <h1>
          {t("topTitle1")} <span>{t("topTitle2")}</span>
        </h1>

        <p className="top-description">{t("topDescription")}</p>

        <Link to="/explorer" className="top-button">
          <Icon name="search" size={18} /> {t("startSearch")}
        </Link>

        <div className="top-badges">
          <span><Icon name="shield" size={16} /> {t("securePayment")}</span>
          <span><Icon name="check" size={16} /> {t("verifiedOwners")}</span>
          <span><Icon name="leaf" size={16} /> {t("lessImpact")}</span>
        </div>
      </div>

      <img
        className="top-image"
        src="https://images.unsplash.com/photo-1580069271332-5a346f1f4fb4?auto=format&fit=crop&w=900&q=80"
        alt=""
      />

    </section>
  );
}
