import { educationData } from "@/config";
import { useTranslation } from "react-i18next";

export const EducationSection = () => {
  const { t } = useTranslation();

  return (
    <section
      id="foundations"
      className="w-full space-y-10 scroll-mt-28 pt-12 border-t border-(--color-hairline)"
    >
      <h2 className="font-display text-4xl sm:text-6xl font-normal text-(--color-fg) leading-tight">
        {t("education.heading", "Education & Background")}
      </h2>

      <div className="space-y-8">
        {educationData.map((edu) => (
          <article
            key={edu.id}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start"
          >
            <div className="lg:col-span-4 space-y-2">
              <p className="text-xs font-mono text-(--color-accent-emerald) tabular-nums">
                {t(edu.period)} · {t("education.badge", "GPA 3.63 / 4.00")}
              </p>
              <p className="text-lg font-medium text-(--color-fg) pt-1">
                {t(edu.institution)}
              </p>
              <p className="text-xs font-mono text-(--color-subtle)">
                Bandung, West Java, Indonesia
              </p>
            </div>

            <div className="lg:col-span-8 space-y-5">
              <h3 className="font-display text-3xl sm:text-4xl font-normal text-(--color-fg) leading-tight">
                {t(edu.degree)}
              </h3>

              <p className="text-sm sm:text-base leading-relaxed text-(--color-muted)">
                {t(
                  "education.summary",
                  "Completed the Bachelor of Informatics Engineering program at Universitas Pasundan (2021 - 2025) with a GPA of 3.63 / 4.00, focusing on web development, software engineering, databases, and computer networks."
                )}
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {[
                  { key: "software_engineering", fallback: "Software Engineering" },
                  { key: "web_development", fallback: "Web Development" },
                  { key: "cloud_computing", fallback: "Cloud Computing" },
                  { key: "relational_databases", fallback: "Relational Databases" },
                  { key: "algorithms_data_structures", fallback: "Algorithms & Data Structures" },
                  { key: "computer_networks", fallback: "Computer Networks" },
                ].map((item) => (
                  <span
                    key={item.key}
                    className="text-xs font-mono px-2.5 py-1 rounded-md bg-(--color-chip) text-(--color-body)"
                  >
                    {t(`education.disciplines.${item.key}`, item.fallback)}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
