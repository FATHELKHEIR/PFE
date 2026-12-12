import { useState } from "react";
import { useTranslation } from "react-i18next";

export default function Contact() {
  const { t } = useTranslation();
  const [nom, setNom] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [envoye, setEnvoye] = useState(false);

  function envoyer(e) {
    e.preventDefault();
    setEnvoye(true);
    setNom("");
    setEmail("");
    setMessage("");
  }

  return (
    <main className="dashboard">
      <p className="section-small">{t("footerHelp")}</p>
      <h1>{t("contactTitle")}</h1>
      <p className="contact-text">{t("contactText")}</p>

      <section className="box">
        {envoye && <p className="success">{t("messageSent")}</p>}

        <form className="product-form" onSubmit={envoyer}>
          <div>
            <label>{t("lastName")}</label>
            <input type="text" value={nom} onChange={(e) => setNom(e.target.value)} required />
          </div>

          <div>
            <label>{t("email")}</label>
            <input type="email" dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div className="full">
            <label>{t("yourMessage")}</label>
            <textarea rows="5" value={message} onChange={(e) => setMessage(e.target.value)} required />
          </div>

          <button className="submit full">{t("send")}</button>
        </form>
      </section>
    </main>
  );
}
