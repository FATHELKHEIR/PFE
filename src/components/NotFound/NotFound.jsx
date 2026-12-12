import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function NotFound() {
  const { t } = useTranslation();

  return (
    <main className="dashboard not-found">
      <h1>404</h1>
      <p className="empty">{t("pageNotFound")}</p>
      <Link to="/" className="submit book-link">{t("backHome")}</Link>
    </main>
  );
}
