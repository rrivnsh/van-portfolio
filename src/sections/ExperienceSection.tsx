import { useTranslation } from "react-i18next";
import { experienceData } from "@/config";

export const ExperienceSection = () => {
  const { t } = useTranslation();

  return (
    <section
      id="journey"
      className="w-full space-y-10 sm:space-y-12 scroll-mt-28 pt-12 border-t border-(--color-hairline)"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <h2 className="font-display text-4xl sm:text-6xl font-normal text-(--color-fg) leading-tight">
          {t("journey.heading", "Work Experience")}
        </h2>

        <p className="font-mono text-xs text-(--color-subtle) tabular-nums">
          {experienceData.length} {t("journey.milestones", "Roles")}
        </p>
      </div>

      {/* Editorial List */}
      <div className="divide-y divide-(--color-hairline)">
        {experienceData.map((exp, idx) => {
          const num = String(idx + 1).padStart(2, "0");

          return (
            <article
              key={exp.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start py-8 sm:py-10 first:pt-2"
            >
              {/* Left Column */}
              <div className="lg:col-span-4 space-y-2">
                <div className="flex items-center gap-3 text-xs font-mono tabular-nums">
                  <span className="text-(--color-subtle)" aria-hidden="true">
                    {num}
                  </span>
                  <span className="text-(--color-accent-emerald)">
                    {t(exp.period)}
                  </span>
                </div>

                <p className="text-base sm:text-lg font-medium text-(--color-fg) pt-1">
                  {t(exp.company)}
                </p>
                {exp.sector && (
                  <p className="text-xs font-mono text-(--color-subtle)">
                    {t(exp.sector)}
                  </p>
                )}
              </div>

              {/* Right Column */}
              <div className="lg:col-span-8 space-y-4">
                <h3 className="font-display text-3xl sm:text-4xl font-normal text-(--color-fg) leading-tight">
                  {t(exp.role)}
                </h3>

                {exp.highlights && exp.highlights.length > 0 && (
                  <ul className="space-y-2.5 text-sm sm:text-[15px] text-(--color-body)">
                    {exp.highlights.map((hlKey, hlIdx) => (
                      <li key={hlIdx} className="flex items-start gap-3">
                        <span
                          className="w-1.5 h-1.5 rounded-full bg-(--color-accent-emerald) mt-2 shrink-0"
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed">{t(hlKey)}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {exp.tech && exp.tech.length > 0 && (
                  <div className="flex flex-wrap gap-2 pt-1">
                    {exp.tech.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-2.5 py-1 rounded-md bg-(--color-chip) text-(--color-body)"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
};

export default ExperienceSection;
