import { educationData } from "@/config";
import { Award, GraduationCap, Sparkles, Building2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { FadeContent } from "@/components/bits";

export const EducationSection = () => {
  const { t } = useTranslation();

  return (
    <section id="foundations" className="section-cv w-full space-y-12 sm:space-y-16 scroll-mt-28 relative">
      {/* Subtle ambient CSS accent glow */}
      <div className="absolute left-1/2 -translate-x-1/2 w-[100vw] max-w-[100vw] pointer-events-none z-0 -top-20 -bottom-24 overflow-hidden select-none" aria-hidden="true">
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[860px] h-[500px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, rgba(16, 185, 129, 0.05) 0%, rgba(16, 185, 129, 0.015) 40%, rgba(16, 185, 129, 0) 70%)",
          }}
        />
        <div className="absolute inset-y-0 left-0 w-28 sm:w-60 bg-gradient-to-r from-(--color-bg) to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-28 sm:w-60 bg-gradient-to-l from-(--color-bg) to-transparent pointer-events-none z-10" />
      </div>

      {/* Header */}
      <FadeContent effect="fade" duration={0.6} trigger="mount">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs text-emerald-400 font-mono tracking-wider font-semibold">
              <GraduationCap className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              <span>{t("education.label", "EDUCATION & ACADEMICS")}</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-normal text-white tracking-normal">
              {t("education.heading", "Education & Background")}
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-(--color-surface-raised) text-xs font-mono text-zinc-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{t("education.badge", "Academic Background")}</span>
          </div>
        </div>
      </FadeContent>

      {/* Scalable Full-Width Academic Journey Rows (ClearPath Milestone Style) */}
      <div className="space-y-12 sm:space-y-16">
        {educationData.map((edu, idx) => {
          const num = String(idx + 1).padStart(2, "0");
          return (
            <FadeContent
              key={edu.id}
              effect="fade"
              duration={0.6}
              trigger="mount"
              delay={idx * 0.1}
            >
              <div
                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start ${
                  idx !== 0 ? "pt-12 sm:pt-16" : ""
                }`}
              >
                {/* Left Column: Number + Period + Institution */}
                <div className="lg:col-span-4 space-y-4">
                  <div className="flex items-baseline gap-4">
                    <span className="font-serif text-6xl sm:text-7xl md:text-8xl font-normal text-(--color-fg)/20 leading-none select-none">
                      {num}
                    </span>
                    <span className="text-xs font-mono text-(--color-muted) px-3 py-1 rounded-full bg-(--color-surface-raised)">
                      {t(edu.period)}
                    </span>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-(--color-muted) block">
                      {t("education.institution_label", "University / Institution")}
                    </span>
                    <div className="flex items-center gap-2 text-base font-semibold text-(--color-fg)">
                      <Building2 className="w-4 h-4 text-(--color-fg) shrink-0" />
                      <span>{t(edu.institution)}</span>
                    </div>
                    <span className="text-xs font-mono text-(--color-muted) block">
                      Bandung, West Java, Indonesia
                    </span>
                  </div>

                  <div className="pt-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-(--color-fg) px-3.5 py-1.5 rounded-full bg-(--color-surface-raised)">
                      <Award className="w-3.5 h-3.5 text-amber-500 shrink-0" aria-hidden="true" />
                      <span>{t("education.degree_badge", "Bachelor's Graduate (2021 — 2025)")}</span>
                    </span>
                  </div>
                </div>

                {/* Right Column: Degree Title + Narrative + Academic Highlights */}
                <div className="lg:col-span-8 space-y-6">
                  <div className="space-y-2">
                    <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 block font-semibold">
                      {t("education.program_label", "Undergraduate Degree Program")}
                    </span>
                    <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal text-white leading-tight">
                      {t(edu.degree)}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base md:text-lg leading-relaxed text-zinc-300 font-normal">
                    {t("education.summary", "Undergraduate coursework focused on software engineering, web development, algorithm design, relational databases, and computer networking.")}
                  </p>

                  {/* Key Academic Pillars & Leadership */}
                  <div className="space-y-3 pt-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 block font-semibold">
                      {t("education.highlights_heading", "Key Academic Highlights & Honors")}
                    </span>
                    <ul className="space-y-3 text-sm text-zinc-300 font-normal">
                      <li className="flex items-start gap-3.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                        <span className="leading-relaxed">
                          <strong className="font-semibold text-white">{t("education.hl1_title")}:</strong>{" "}
                          {t("education.hl1_desc")}
                        </span>
                      </li>
                      <li className="flex items-start gap-3.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                        <span className="leading-relaxed">
                          <strong className="font-semibold text-white">{t("education.hl2_title")}:</strong>{" "}
                          {t("education.hl2_desc")}
                        </span>
                      </li>
                      <li className="flex items-start gap-3.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                        <span className="leading-relaxed">
                          <strong className="font-medium text-(--color-fg)">{t("education.hl3_title")}:</strong>{" "}
                          {t("education.hl3_desc")}
                        </span>
                      </li>
                    </ul>
                  </div>

                  {/* Core Academic Competency Pills */}
                  <div className="pt-3 space-y-2.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-(--color-muted) block">
                      {t("education.disciplines_heading", "Core Academic Disciplines")}
                    </span>
                    <div className="flex flex-wrap gap-2.5">
                      {[
                        { key: "software_engineering", fallback: "Software Engineering" },
                        { key: "distributed_systems", fallback: "Distributed Systems" },
                        { key: "cloud_infrastructure", fallback: "Cloud Infrastructure" },
                        { key: "relational_databases", fallback: "Relational Databases" },
                        { key: "algorithms_data_structures", fallback: "Algorithms & Data Structures" },
                        { key: "computer_networks", fallback: "Computer Networks" },
                      ].map((item) => (
                        <span
                          key={item.key}
                          className="text-xs font-mono px-3.5 py-1.5 rounded-full bg-(--color-surface-raised) text-(--color-fg)"
                        >
                          {t(`education.disciplines.${item.key}`, item.fallback)}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </FadeContent>
          );
        })}
      </div>
    </section>
  );
};
