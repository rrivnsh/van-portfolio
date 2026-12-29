import { useTranslation } from "react-i18next";
import { Plus } from "lucide-react";
import { experienceData } from "@/config";

export const ExperienceSection = () => {
  const { t } = useTranslation();

  return (
    <section id="journey" className="sheet tone-ink">
      <div className="sheet-body px-(--gutter) pt-20 lg:pt-32 pb-28 lg:pb-40">
        <h2 className="title-lg">{t("journey.heading")}</h2>
        <div className="mt-10 lg:mt-20 border-b border-line">
          {experienceData.map((exp, i) => (
            <details
              key={exp.id}
              name="job"
              open={i === 0}
              className="job group border-t border-line"
            >
              <summary className="grid grid-cols-[1fr_auto] lg:grid-cols-[3fr_8fr_auto] items-center gap-x-6 gap-y-1 py-5 lg:py-7">
                <span className="max-lg:col-start-1 text-muted tabular-nums">{t(exp.period)}</span>
                <span className="max-lg:col-start-1">
                  <span
                    role="heading"
                    aria-level={3}
                    className="title-md block group-hover:text-highlight group-open:text-highlight transition-colors"
                  >
                    {t(exp.role)}
                  </span>
                  <span className="block mt-1.5 text-muted">{t(exp.company)}</span>
                </span>
                <Plus
                  size={28}
                  strokeWidth={1.25}
                  aria-hidden="true"
                  className="max-lg:col-start-2 max-lg:row-start-1 max-lg:row-span-2 group-open:rotate-45 transition-transform"
                />
              </summary>
              <div className="lg:grid grid-cols-[3fr_8fr_1.75rem] gap-x-6 pb-8 lg:pb-12">
                <div className="lg:col-start-2">
                  <ul className="grid gap-3 max-w-[68ch]">
                    {exp.highlights.map((h) => (
                      <li key={h}>{t(h)}</li>
                    ))}
                  </ul>
                  <p className="mt-5 text-sm text-muted">{exp.tech.join(", ")}</p>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
};
