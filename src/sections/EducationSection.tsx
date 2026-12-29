import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { experienceData } from "@/config";

const DISCIPLINES = [
  "software_engineering",
  "web_development",
  "cloud_computing",
  "relational_databases",
  "algorithms_data_structures",
  "computer_networks",
];

// google developer on campus and bangkit ran during university
const DURING_STUDY = experienceData.filter((e) => e.id === 4 || e.id === 5);

export const EducationSection = () => {
  const { t } = useTranslation();
  const words = t("education.statement").split(" ");

  return (
    <section id="foundations" className="sheet tone-green">
      <div className="sheet-body px-(--gutter) pt-20 lg:pt-32 pb-28 lg:pb-40">
        <h2 className="text-muted lg:text-lg">{t("nav.foundations")}</h2>
        <p className="reveal-text title-lg mt-4 max-w-[22ch]">
          {words.map((word, i) => (
            <span key={i} style={{ "--p": i / words.length } as CSSProperties}>
              {word}{" "}
            </span>
          ))}
        </p>
        <div className="mt-14 lg:mt-24 grid sm:grid-cols-2 gap-x-16 gap-y-12">
          <div>
            <h3 className="text-muted">{t("education.studied")}</h3>
            <ul className="mt-3 border-b border-line">
              {DISCIPLINES.map((key) => (
                <li key={key} className="py-2.5 border-t border-line">
                  {t(`education.disciplines.${key}`)}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-muted">{t("education.during")}</h3>
            <ul className="mt-3 border-b border-line">
              {DURING_STUDY.map((e) => (
                <li key={e.id} className="py-3 border-t border-line">
                  {t(e.company)}
                  <span className="block mt-1 text-sm text-muted">
                    {t(e.role)}, {t(e.period)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
