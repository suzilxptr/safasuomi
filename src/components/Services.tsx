import type { CSSProperties } from "react";
import {
  AppWindow,
  Building2,
  BrushCleaning,
  House,
  Package,
  Sparkles,
  Truck,
  type LucideProps,
} from "lucide-react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export const serviceIds = ["home", "deep", "moveout", "window", "office", "moving", "commercial"] as const;
export type ServiceId = (typeof serviceIds)[number];

// Shown as tiles on the home page; the rest are reachable from the header menu.
export const popularServiceIds = serviceIds.filter((id) => id !== "commercial");

const icons = {
  home: BrushCleaning,
  deep: Sparkles,
  moveout: Package,
  window: AppWindow,
  office: Building2,
  moving: Truck,
  commercial: House,
} as const;

export function ServiceIcon({ id, ...props }: { id: ServiceId } & LucideProps) {
  const Icon = icons[id];
  return <Icon aria-hidden="true" {...props} />;
}

export default function Services() {
  const { t } = useTranslation();
  return (
    <section id="services" className="section section-services">
      <div className="container">
        <h2 className="reveal">{t("services.title")}</h2>
        <div className="service-tiles">
          {popularServiceIds.map((id, i) => (
            <Link
              key={id}
              to={`/services/${id}`}
              className="tile reveal"
              style={{ "--d": `${i * 60}ms` } as CSSProperties}
            >
              <ServiceIcon id={id} size={40} strokeWidth={1.6} />
              <span>{t(`services.items.${id}.title`)}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
