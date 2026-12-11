import { useState } from "react";
import { useTranslation } from "react-i18next";
import { lire, sauvegarder, produitsDeBase } from "../database";

const categories = [
  { valeur: "Outils", texte: "catTools" },
  { valeur: "Électronique", texte: "catElectronics" },
  { valeur: "Sport", texte: "catSport" },
  { valeur: "Maison", texte: "catHome" },
  { valeur: "Voyage", texte: "catTravel" },
  { valeur: "Fête", texte: "catParty" },
];

const villes = ["Casablanca", "Rabat", "Marrakech", "Fès", "Tanger", "Agadir", "Meknès", "Oujda", "Kénitra", "Tétouan"];

export default function AjouterProduit({ user, apresAjout }) {
  const { t } = useTranslation();
  const [titre, setTitre] = useState("");
  const [categorie, setCategorie] = useState("");
  const [prix, setPrix] = useState("");
  const [ville, setVille] = useState("");
  const [quartier, setQuartier] = useState("");
  const [image, setImage] = useState("");

  function ajouter(e) {
    e.preventDefault();

    const produits = lire("produits", produitsDeBase);
    const nouveau = {
      id: Date.now(),
      titre: titre,
      prix: Number(prix),
      ville: ville + ", " + quartier,
      categorie: categorie,
      note: 0,
      proprietaire: user.email,
      image: image,
    };

    sauvegarder("produits", [...produits, nouveau]);
    apresAjout();
  }

  return (
    <section className="box">
      <h2>{t("tabAddProduct")}</h2>

      <form className="product-form" onSubmit={ajouter}>

        <div className="full">
          <label>{t("productName")}</label>
          <input
            type="text"
            placeholder={t("productNamePlaceholder")}
            value={titre}
            onChange={(e) => setTitre(e.target.value)}
            required
          />
        </div>

        <div>
          <label>{t("category")}</label>
          <select value={categorie} onChange={(e) => setCategorie(e.target.value)} required>
            <option value="" disabled>{t("chooseCategory")}</option>
            {categories.map((c) => (
              <option key={c.valeur} value={c.valeur}>{t(c.texte)}</option>
            ))}
          </select>
        </div>

        <div>
          <label>{t("pricePerDay")}</label>
          <input
            type="number"
            min="1"
            placeholder="100"
            value={prix}
            onChange={(e) => setPrix(e.target.value)}
            required
          />
        </div>

        <div>
          <label>{t("city")}</label>
          <select value={ville} onChange={(e) => setVille(e.target.value)} required>
            <option value="" disabled>{t("chooseCity")}</option>
            {villes.map((v) => (
              <option key={v} value={v}>{v}</option>
            ))}
          </select>
        </div>

        <div>
          <label>{t("district")}</label>
          <input
            type="text"
            placeholder={t("districtPlaceholder")}
            value={quartier}
            onChange={(e) => setQuartier(e.target.value)}
            required
          />
        </div>

        <div className="full">
          <label>{t("imageUrl")}</label>
          <input
            type="url"
            dir="ltr"
            placeholder="https://..."
            value={image}
            onChange={(e) => setImage(e.target.value)}
            required
          />
          {image && <img className="image-preview" src={image} alt="" />}
        </div>

        <button className="submit full">{t("publish")}</button>

      </form>
    </section>
  );
}
