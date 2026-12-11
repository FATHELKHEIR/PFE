import { useTranslation } from "react-i18next";
import Icon from "../components/Icon/Icon";

export default function Recherche({ recherche, setRecherche }) {
  const { t } = useTranslation();

  return (
    <div>
      <h1 className="explorer-title">{t("explorerTitle")}</h1>

      <div className="search-box">
        <Icon name="search" size={20} />
        <input
          type="text"
          placeholder={t("searchPlaceholder")}
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>
    </div>
  );
}
