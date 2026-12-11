import { useTranslation } from "react-i18next";
import ProductCard from "../components/ProductCard/ProductCard";

export default function ProductFiltered({ produits }) {
  const { t } = useTranslation();

  return (
    <section className="results">
      <p className="results-count">
        {produits.length} {t("results")}
      </p>

      {produits.length === 0 ? (
        <p className="no-results">{t("noResults")}</p>
      ) : (
        <div className="products-list">
          {produits.map((produit) => (
            <ProductCard key={produit.id} produit={produit} />
          ))}
        </div>
      )}
    </section>
  );
}
