import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { lire, produitsDeBase, produitVisible } from "../database";
import Recherche from "./Recherche";
import Filtre from "./Filtre";
import ProductFiltered from "./ProductFiltered";

export default function Explorer() {
  const [recherche, setRecherche] = useState("");
  const [searchParams] = useSearchParams();
  const [categorie, setCategorie] = useState(searchParams.get("categorie") || "Toutes");
  const [prixMax, setPrixMax] = useState(350);
  const [tri, setTri] = useState("note");

  const produits = lire("produits", produitsDeBase).filter(produitVisible);

  let resultats = produits.filter((produit) =>
    produit.titre.toLowerCase().includes(recherche.toLowerCase())
  );

  if (categorie !== "Toutes") {
    resultats = resultats.filter((produit) => produit.categorie === categorie);
  }

  resultats = resultats.filter((produit) => produit.prix <= prixMax);

  if (tri === "note") {
    resultats.sort((a, b) => b.note - a.note);
  }
  if (tri === "prixCroissant") {
    resultats.sort((a, b) => a.prix - b.prix);
  }
  if (tri === "prixDecroissant") {
    resultats.sort((a, b) => b.prix - a.prix);
  }

  return (
    <main className="explorer">
      <Recherche recherche={recherche} setRecherche={setRecherche} />

      <div className="explorer-content">
        <Filtre
          categorie={categorie}
          setCategorie={setCategorie}
          prixMax={prixMax}
          setPrixMax={setPrixMax}
          tri={tri}
          setTri={setTri}
        />
        <ProductFiltered produits={resultats} />
      </div>
    </main>
  );
}
