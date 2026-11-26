import { ArrowRight, CircleCheck, FileText, LayoutGrid } from "lucide-react";
import { useTranslation } from "react-i18next";

const badges = ["reliable", "flexible", "local"] as const;

export default function Hero() {
  const { t } = useTranslation();
  return (
    <section id="home" className="hero">
      <div className="hero-copy">
        <h1>{t("hero.title")}</h1>
        <svg className="swoosh" viewBox="0 0 230 16" aria-hidden="true">
          <defs>
            <linearGradient id="swoosh-grad" x1="0" x2="1">
              <stop offset="0" stopColor="#3d8bff" />
              <stop offset="1" stopColor="#8cc0ff" />
            </linearGradient>
          </defs>
          <path d="M3 11 C60 4 150 2 227 6" fill="none" stroke="url(#swoosh-grad)" strokeWidth="5" strokeLinecap="round" />
        </svg>
        <p className="hero-text">{t("hero.subtitle")}</p>
        <div className="hero-actions">
          <a href="#contact" className="btn btn-light">
            <FileText size={20} aria-hidden="true" />
            {t("hero.cta")}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
          <a href="#services" className="btn btn-ghost">
            <LayoutGrid size={20} aria-hidden="true" />
            {t("hero.secondary")}
          </a>
        </div>
        <ul className="hero-badges">
          {badges.map((b) => (
            <li key={b}>
              <CircleCheck size={20} aria-hidden="true" />
              {t(`hero.badges.${b}`)}
            </li>
          ))}
        </ul>
      </div>
      <img className="hero-photo" src="/hero.webp" alt="" width="691" height="524" fetchPriority="high" />
    </section>
  );
}
