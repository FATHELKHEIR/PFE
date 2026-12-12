import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import Icon from "../Icon/Icon";

export default function ProductCard({ produit }) {
  const { t } = useTranslation();

  return (
    <Link to={"/produit/" + produit.id} className="product-card">
      <img src={produit.image} alt={produit.titre} />

      <div className="product-info">
        <div className="product-top">
          <h3>{produit.titre}</h3>
          <span className="rating">
            <Icon name="star" size={14} /> {produit.note > 0 ? produit.note : t("new")}
          </span>
        </div>

        <p className="product-city">
          <Icon name="pin" size={14} /> {produit.ville}
        </p>

        <div className="card-bottom">
          <p className="product-price">
            <strong>{produit.prix} MAD</strong> {t("perDay")}
          </p>
          <span className="card-button">{t("bookNow")}</span>
        </div>
      </div>
    </Link>
  );
}
