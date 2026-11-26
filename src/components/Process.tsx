import { Fragment, type CSSProperties } from "react";
import { ArrowRight, CalendarDays, CircleCheck, ClipboardList, Tag } from "lucide-react";
import { useTranslation } from "react-i18next";

const steps = [
  { id: "one", Icon: ClipboardList },
  { id: "two", Icon: Tag },
  { id: "three", Icon: CalendarDays },
  { id: "four", Icon: CircleCheck },
] as const;

export default function Process() {
  const { t } = useTranslation();
  return (
    <section id="process" className="process">
      <div className="container process-inner">
        <div className="process-intro reveal">
          <h2>{t("process.title")}</h2>
          <p>{t("process.subtitle")}</p>
        </div>
        <ol className="steps">
          {steps.map(({ id, Icon }, i) => (
            <Fragment key={id}>
              <li className="step reveal" style={{ "--d": `${i * 100}ms` } as CSSProperties}>
                <span className="step-num">{i + 1}</span>
                <Icon size={38} strokeWidth={1.6} aria-hidden="true" />
                <h3>{t(`process.steps.${id}`)}</h3>
              </li>
              {i < steps.length - 1 && (
                <li className="step-arrow" aria-hidden="true">
                  <ArrowRight size={20} />
                </li>
              )}
            </Fragment>
          ))}
        </ol>
      </div>
    </section>
  );
}
