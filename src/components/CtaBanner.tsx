import { ArrowRight, FileText, SprayCan, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function CtaBanner() {
  const { t } = useTranslation();
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta reveal">
          <div className="cta-icon" aria-hidden="true">
            <SprayCan size={64} strokeWidth={1.4} />
            <Sparkles className="cta-sparkle" size={26} strokeWidth={1.5} />
          </div>
          <div className="cta-text">
            <h2>{t("cta.title")}</h2>
            <p>{t("cta.text")}</p>
          </div>
          <a href="#contact" className="btn btn-light">
            <FileText size={20} aria-hidden="true" />
            {t("hero.cta")}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
