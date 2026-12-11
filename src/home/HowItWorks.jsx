import { useTranslation } from "react-i18next";
import Icon from "../components/Icon/Icon";

const steps = [
  { icon: "search", titre: "step1Title", texte: "step1Text" },
  { icon: "calendar", titre: "step2Title", texte: "step2Text" },
  { icon: "sparkles", titre: "step3Title", texte: "step3Text" },
];

export default function HowItWorks() {
  const { t } = useTranslation();

  return (
    <section className="section how">
      <p className="section-small">{t("howSmall")}</p>
      <h2 className="section-title">{t("howTitle")}</h2>

      <div className="steps">
        {steps.map((step) => (
          <div key={step.titre} className="step">
            <span className="step-icon">
              <Icon name={step.icon} size={27} />
            </span>
            <h3>{t(step.titre)}</h3>
            <p>{t(step.texte)}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
