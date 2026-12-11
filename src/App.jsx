import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Authentification from "./Authentification/Authentification";
import Home from "./home/Home";
import Explorer from "./Explorer/Explorer";
import Produit from "./Produit/Produit";
import TableauDeBort from "./TableauDeBort/TableauDeBort";
import Administration from "./Administration/Administration";
import Footer from "./components/footer/Footer";
import { utilisateurConnecte } from "./database";

export default function App() {
  const [user, setUser] = useState(utilisateurConnecte());

  return (
    <BrowserRouter>
      <Navbar user={user} setUser={setUser} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Authentification user={user} setUser={setUser} />} />
        <Route path="/explorer" element={<Explorer />} />
        <Route path="/produit/:id" element={<Produit user={user} />} />
        <Route path="/dashboard" element={<TableauDeBort user={user} setUser={setUser} />} />
        <Route path="/admin" element={<Administration user={user} />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
