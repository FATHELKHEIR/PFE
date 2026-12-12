import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { lire, produitsDeBase, produitVisible } from "../database";
import ProductCard from "../components/ProductCard/ProductCard";

export default function ProduitPopulaire() {
  const { t } = useTranslation();
  const produits = lire("produits", produitsDeBase).filter(produitVisible);

  return (
    <section className="popular">
      <div className="section">

        <div className="section-head">
          <div>
            <p className="section-small">{t("popularSmall")}</p>
            <h2 className="section-title">{t("popularTitle")}</h2>
          </div>
          <Link to="/explorer" className="see-all">{t("seeAll")}</Link>
        </div>

        <div className="products-list">
          {produits.slice(0, 8).map((produit) => (
            <ProductCard key={produit.id} produit={produit} />
          ))}
        </div>

      </div>
    </section>
  );
}
