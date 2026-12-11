import { useTranslation } from "react-i18next";

const categories = [
  { valeur: "Toutes", texte: "allCategories" },
  { valeur: "Outils", texte: "catTools" },
  { valeur: "Électronique", texte: "catElectronics" },
  { valeur: "Sport", texte: "catSport" },
  { valeur: "Maison", texte: "catHome" },
  { valeur: "Voyage", texte: "catTravel" },
  { valeur: "Fête", texte: "catParty" },
];

export default function Filtre({ categorie, setCategorie, prixMax, setPrixMax, tri, setTri }) {
  const { t } = useTranslation();

  function reset() {
    setCategorie("Toutes");
    setPrixMax(350);
    setTri("note");
  }

  return (
    <aside className="filter-box">

      <div className="filter-head">
        <h2>{t("filters")}</h2>
        <button onClick={reset}>{t("reset")}</button>
      </div>

      <h3>{t("category")}</h3>
      {categories.map((c) => (
        <label key={c.valeur}>
          <input
            type="radio"
            name="categorie"
            checked={categorie === c.valeur}
            onChange={() => setCategorie(c.valeur)}
          />
          {t(c.texte)}
        </label>
      ))}

      <h3>
        {t("maxPrice")} : <span className="price-max">{prixMax} MAD</span>
      </h3>
      <input
        type="range"
        min="50"
        max="350"
        step="10"
        value={prixMax}
        onChange={(e) => setPrixMax(Number(e.target.value))}
      />

      <h3>{t("sortBy")}</h3>
      <select value={tri} onChange={(e) => setTri(e.target.value)}>
        <option value="note">{t("sortRating")}</option>
        <option value="prixCroissant">{t("sortPriceUp")}</option>
        <option value="prixDecroissant">{t("sortPriceDown")}</option>
      </select>

    </aside>
  );
}
