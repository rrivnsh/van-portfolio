import { useTranslation } from "react-i18next";
import { ArrowDownRight, Mail, FileDown, MapPin } from "lucide-react";
import { ActionButton } from "@/components/ActionButton";

import cvEn from "@/assets/cv/CV_M Rivan Sahronie.pdf";
import cvId from "@/assets/cv/CV_Muhamad Rivan Sahronie.pdf";

interface OverviewSectionProps {
  onNavigateSection?: (sectionId: string) => void;
}

export const OverviewSection = ({ onNavigateSection }: OverviewSectionProps) => {
  const { t, i18n } = useTranslation();

  const cvUrl = i18n.language === "en" ? cvEn : cvId;
  const cvFileName =
    i18n.language === "en"
      ? "CV_M_Rivan_Sahronie.pdf"
      : "CV_Muhamad_Rivan_Sahronie.pdf";

  const handleNavigate = (id: string) => {
    if (onNavigateSection) {
      onNavigateSection(id);
    }
  };

  const pillars = [
    {
      id: 0,
      number: "01",
      title: t("overview.pillar1_title", "Maintainable Frontend Code"),
      tagline: t("overview.pillar1_tagline", "Reusable components and careful refactors"),
      description: t(
        "overview.pillar1_desc",
        "Structuring UI with reusable components and refactoring step by step so responsive updates and bug fixes do not disrupt existing business logic."
      ),
    },
    {
      id: 1,
      number: "02",
      title: t("overview.pillar2_title", "Responsive & Tested UI"),
      tagline: t("overview.pillar2_tagline", "Checked across desktop, tablet, and mobile"),
      description: t(
        "overview.pillar2_desc",
        "Translating Figma designs into responsive layouts, replacing raw browser dialogs with consistent components, and checking page performance with DevTools and Lighthouse."
      ),
    },
    {
      id: 2,
      number: "03",
      title: t("overview.pillar3_title", "Documentation & Feedback"),
      tagline: t("overview.pillar3_tagline", "Practical handoff and steady iteration"),
      description: t(
        "overview.pillar3_desc",
        "Writing PRD/SRS notes, mapping system flows with Mermaid, and iterating quickly on testing and code review feedback from leads and teammates."
      ),
    },
  ];

  const stackRows = [
    {
      label: t("hero.stack_client", "Frontend / UI"),
      value: "Vue · Nuxt 3 · React · TypeScript",
    },
    {
      label: t("hero.stack_backend", "Backend / API"),
      value: "Laravel · PHP · Node.js · REST API",
    },
    {
      label: t("hero.stack_data", "Database & Cloud"),
      value: "PostgreSQL · MySQL · GCP · Docker",
    },
    {
      label: t("hero.stack_styling", "Tools & QA"),
      value: "Git · Figma · DevTools · Lighthouse",
    },
  ];

  return (
    <section
      id="hero"
      className="w-full space-y-20 sm:space-y-24 scroll-mt-28 relative"
    >
      {/* Hero Area */}
      <div className="pt-4 sm:pt-8 md:pt-10 space-y-10 sm:space-y-12">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono text-(--color-muted)">
          <span className="inline-flex items-center gap-2 text-(--color-fg)">
            <span
              className="w-2 h-2 rounded-full bg-(--color-accent-emerald) shrink-0"
              aria-hidden="true"
            />
            <span>{t("hero.available")}</span>
          </span>
          <span className="text-(--color-subtle)" aria-hidden="true">
            ·
          </span>
          <span className="inline-flex items-center gap-1.5 text-(--color-subtle)">
            <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t("hero.location", "Bandung, West Java")}</span>
          </span>
        </div>

        <div className="space-y-4 max-w-5xl">
          <p className="font-mono text-xs sm:text-sm text-(--color-subtle)">
            Muhamad Rivan Sahronie · {t("hero.title_badge", "Web Developer & IT Support")}
          </p>
          <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-normal tracking-tight text-(--color-fg) leading-[1.04]">
            {t("hero.headline", "Building Practical, Maintainable Web Applications.")}
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-4 border-t border-(--color-hairline) items-start">
          {/* Left: Narrative & Actions */}
          <div className="lg:col-span-7 space-y-7">
            <p className="text-base sm:text-lg text-(--color-body) leading-relaxed max-w-2xl">
              {t(
                "hero.statement",
                "Informatics Engineering graduate based in Bandung with work and project experience in web development and IT Support. I build web interfaces with Vue, Nuxt, and React, connect frontend features to Laravel and Node.js REST APIs, and handle web deployments."
              )}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <ActionButton
                variant="primary"
                onClick={() => handleNavigate("work")}
                className="w-full sm:w-auto"
              >
                <span>{t("hero.cta_work", "View Projects")}</span>
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </ActionButton>

              <ActionButton
                variant="secondary"
                onClick={() => handleNavigate("contact")}
                className="w-full sm:w-auto"
              >
                <Mail className="w-4 h-4 text-(--color-accent-emerald)" aria-hidden="true" />
                <span>{t("hero.cta_contact", "Get in Touch")}</span>
              </ActionButton>

              <ActionButton
                as="a"
                href={cvUrl}
                download={cvFileName}
                variant="ghost"
                className="w-full sm:w-auto font-mono text-xs"
              >
                <FileDown className="w-4 h-4 text-(--color-accent-emerald)" aria-hidden="true" />
                <span>
                  {t("hero.cta_cv", "Download CV")} ({i18n.language.toUpperCase()})
                </span>
              </ActionButton>
            </div>
          </div>

          {/* Right: Core Stack */}
          <div className="lg:col-span-5 rounded-2xl bg-(--color-surface) p-6 space-y-4">
            <div className="flex items-center justify-between text-xs font-mono gap-2">
              <span className="text-(--color-accent-emerald) font-medium shrink-0">
                {t("hero.core_stack", "Core Stack")}
              </span>
              <span className="text-(--color-subtle) tabular-nums truncate">
                {t("hero.informatics_unpas", "Informatics · Univ. Pasundan (GPA 3.63)")}
              </span>
            </div>

            <dl className="divide-y divide-(--color-hairline)">
              {stackRows.map((row) => (
                <div
                  key={row.label}
                  className="py-3 first:pt-1 last:pb-0 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 text-xs font-mono"
                >
                  <dt className="text-(--color-subtle) shrink-0">{row.label}</dt>
                  <dd className="text-(--color-fg) sm:text-right">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* How I Work */}
      <div className="pt-12 border-t border-(--color-hairline) space-y-8">
        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-mono text-(--color-accent-emerald) font-medium">
            {t("overview.approach_label", "How I Work")}
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-normal text-(--color-fg) leading-[1.1]">
            {t(
              "overview.approach_heading",
              "Readable code, careful UI implementation, and clear documentation."
            )}
          </h2>
          <p className="text-sm sm:text-base text-(--color-muted) leading-relaxed">
            {t(
              "overview.approach_desc",
              "My day-to-day work focuses on building responsive interfaces, connecting frontend features to backend APIs, fixing bugs without breaking existing logic, and improving code through reviews and documentation."
            )}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar) => (
            <article
              key={pillar.id}
              className="rounded-2xl bg-(--color-surface) p-6 space-y-3"
            >
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-(--color-accent-emerald)">
                  {pillar.tagline}
                </span>
                <span
                  className="text-(--color-subtle) tabular-nums select-none"
                  aria-hidden="true"
                >
                  {pillar.number}
                </span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-normal text-(--color-fg) leading-tight pt-1">
                {pillar.title}
              </h3>

              <p className="text-sm text-(--color-muted) leading-relaxed">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OverviewSection;
