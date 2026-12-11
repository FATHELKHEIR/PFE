import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { lire, sauvegarder, usersDeBase, reservationsDeBase, signalementsDeBase } from "../database";
import Stats from "./Stats";
import Demandes from "./Demandes";
import Signials from "./Signials";

export default function Administration({ user }) {
  const { t } = useTranslation();
  const [users, setUsers] = useState(lire("users", usersDeBase));
  const [signalements, setSignalements] = useState(lire("signalements", signalementsDeBase));
  const reservations = lire("reservations", reservationsDeBase);

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (user.role !== "admin") {
    return <Navigate to="/dashboard" />;
  }

  function repondreDemande(email, accepte) {
    const nouveaux = users.map((u) => {
      if (u.email !== email) {
        return u;
      }
      if (accepte) {
        return { ...u, role: "proprietaire", demandeProprietaire: false };
      }
      return { ...u, demandeProprietaire: false };
    });
    setUsers(nouveaux);
    sauvegarder("users", nouveaux);
  }

  function traiterSignalement(id) {
    const nouveaux = signalements.filter((s) => s.id !== id);
    setSignalements(nouveaux);
    sauvegarder("signalements", nouveaux);
  }

  return (
    <main className="dashboard">

      <p className="section-small">{t("adminSpace")}</p>
      <h1>{t("adminTitle")}</h1>

      <Stats users={users} reservations={reservations} signalements={signalements} />
      <Demandes users={users} repondreDemande={repondreDemande} />
      <Signials signalements={signalements} traiterSignalement={traiterSignalement} />

    </main>
  );
}
