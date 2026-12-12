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

export default function AjouterProduit({ user, produit, apresAjout }) {
  const { t } = useTranslation();
  const [titre, setTitre] = useState(produit ? produit.titre : "");
  const [categorie, setCategorie] = useState(produit ? produit.categorie : "");
  const [prix, setPrix] = useState(produit ? produit.prix : "");
  const [ville, setVille] = useState(produit ? produit.ville.split(", ")[0] : "");
  const [quartier, setQuartier] = useState(produit ? produit.ville.split(", ")[1] || "" : "");
  const [description, setDescription] = useState(produit ? produit.description || "" : "");
  const [image, setImage] = useState(produit ? produit.image : "");

  function ajouter(e) {
    e.preventDefault();

    const produits = lire("produits", produitsDeBase);
    const infos = {
      titre: titre,
      prix: Number(prix),
      ville: ville + ", " + quartier,
      categorie: categorie,
      description: description,
      image: image,
      statut: "en_attente",
    };

    if (produit) {
      sauvegarder("produits", produits.map((p) => (p.id === produit.id ? { ...p, ...infos } : p)));
      apresAjout(true);
      return;
    }

    const nouveau = {
      ...infos,
      id: Date.now(),
      note: 0,
      proprietaire: user.email,
    };

    sauvegarder("produits", [...produits, nouveau]);
    apresAjout(false);
  }

  return (
    <section className="box">
      <h2>{produit ? t("editProduct") : t("tabAddProduct")}</h2>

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
          <label>{t("productDescription")}</label>
          <textarea
            rows="3"
            placeholder={t("descriptionPlaceholder")}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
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

        <button className="submit full">{produit ? t("saveChanges") : t("publish")}</button>

      </form>
    </section>
  );
}
