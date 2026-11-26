import type { CSSProperties } from "react";
import { Leaf } from "lucide-react";
import { useTranslation } from "react-i18next";

const items = ["services", "flexible", "team", "pricing", "area"] as const;

export default function About() {
  const { t } = useTranslation();
  return (
    <section id="about" className="section why">
      <div className="container why-grid">
        <img className="why-photo reveal" src="/why.webp" alt="" width="684" height="468" loading="lazy" />
        <div className="why-main reveal" style={{ "--d": "80ms" } as CSSProperties}>
          <h2>{t("about.title")}</h2>
          <ul className="checklist">
            {items.map((id) => (
              <li key={id}>{t(`about.items.${id}`)}</li>
            ))}
          </ul>
        </div>
        <aside className="why-card reveal" style={{ "--d": "160ms" } as CSSProperties}>
          <Leaf size={44} strokeWidth={1.8} aria-hidden="true" />
          <h3>{t("about.responsible.title")}</h3>
          <p>{t("about.responsible.text")}</p>
        </aside>
      </div>
    </section>
  );
}
