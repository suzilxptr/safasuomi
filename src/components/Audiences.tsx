import type { CSSProperties } from "react";
import { ArrowRight, Building2, House, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

const items = [
  { id: "homes", to: "/services/home", Icon: House },
  { id: "business", to: "/services/office", Icon: Building2 },
  { id: "moving", to: "/services/moving", Icon: Truck },
] as const;

export default function Audiences() {
  const { t } = useTranslation();
  return (
    <section className="audiences">
      <div className="container audience-grid">
        {items.map(({ id, to, Icon }, i) => (
          <Link key={id} to={to} className="audience reveal" style={{ "--d": `${i * 80}ms` } as CSSProperties}>
            <span className="audience-icon">
              <Icon size={34} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <h3>{t(`audiences.${id}.title`)}</h3>
            <ArrowRight className="audience-arrow" size={22} aria-hidden="true" />
            <p>{t(`audiences.${id}.text`)}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
