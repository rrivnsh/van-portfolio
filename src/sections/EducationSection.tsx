import { educationData } from "@/config";
import { Award, GraduationCap, Sparkles, Building2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import { FadeContent, AnimatedContent, Galaxy } from "@/components/bits";

interface EducationSectionProps {
  hideBackground?: boolean;
}

export const EducationSection = ({ hideBackground = false }: EducationSectionProps) => {
  const { t } = useTranslation();

  return (
    <section id="foundations" className="w-full space-y-12 sm:space-y-16 scroll-mt-28 relative">
      {/* Full-width 100vw Volumetric Galaxy Canvas - Standalone Fallback */}
      {!hideBackground && (
        <div className="absolute left-1/2 -translate-x-1/2 w-screen pointer-events-none z-0 -top-28 -bottom-28 h-[calc(100%+220px)] overflow-hidden select-none">
          <Galaxy
            density={1}
            glowIntensity={0.35}
            flareIntensity={1}
            starSpeed={0.4}
            mouseRepulsion={true}
            clickWarp={true}
            starColors={["#10b981", "#38bdf8", "#818cf8", "#c084fc"]}
            transparent={true}
            intro={false}
            opacity={0.8}
          />
          {/* Soft edge masks */}
          <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-(--color-bg) to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-(--color-bg) to-transparent" />
        </div>
      )}

      {/* Header */}
      <FadeContent effect="fade" duration={0.6} trigger="mount">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs text-emerald-400 font-mono tracking-wider font-semibold">
              <GraduationCap className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              <span>{t("education.label", "EDUCATION & ACADEMICS")}</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-normal text-white tracking-tight">
              {t("education.heading", "Education & Distinctions")}
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-(--color-surface-raised) text-xs font-mono text-zinc-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Academic Milestones</span>
          </div>
        </div>
      </FadeContent>

      {/* Scalable Full-Width Academic Journey Rows (ClearPath Milestone Style) */}
      <div className="space-y-12 sm:space-y-16">
        {educationData.map((edu, idx) => {
          const num = String(idx + 1).padStart(2, "0");
          return (
            <AnimatedContent
              key={edu.id}
              distance={40}
              direction="vertical"
              duration={0.8}
              ease="power3.out"
              threshold={0.15}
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
                      University / Institution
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
                      <span>Bachelor's Graduate (2021 — 2025)</span>
                    </span>
                  </div>
                </div>

                {/* Right Column: Degree Title + Narrative + Academic Highlights */}
                <div className="lg:col-span-8 space-y-6">
                  <div className="space-y-2">
                    <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 block font-semibold">
                      Undergraduate Degree Program
                    </span>
                    <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal text-white leading-tight">
                      {t(edu.degree)}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base md:text-lg leading-relaxed text-zinc-300 font-normal">
                    Rigorous academic curriculum covering software engineering, distributed cloud systems, modern web architectures, algorithm design, relational database models, and cloud infrastructure.
                  </p>

                  {/* Key Academic Pillars & Leadership */}
                  <div className="space-y-3 pt-2">
                    <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 block font-semibold">
                      Key Academic Highlights & Honors
                    </span>
                    <ul className="space-y-2.5 text-sm text-zinc-300 font-normal">
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                        <span className="leading-relaxed">
                          <strong className="font-semibold text-white">National Capstone Distinction:</strong> Selected for Bangkit Academy 2024 and achieved the <em>Best Capstone Product Award</em> among 200+ universities across Indonesia.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                        <span className="leading-relaxed">
                          <strong className="font-semibold text-white">Developer Community Leadership:</strong> Served as Curriculum Developer for Google Developer on Campus (GDGoC Unpas), authoring Google Cloud Platform learning modules and mentoring peer students.
                        </span>
                      </li>
                      <li className="flex items-start gap-2.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                        <span className="leading-relaxed">
                          <strong className="font-medium text-(--color-fg)">Applied Engineering Focus:</strong> Successfully architected and deployed multiple full-stack production systems including Tavio.id, BabyGrowth, and SixSafe.id during academic tenure.
                        </span>
                      </li>
                    </ul>
                  </div>

                  {/* Core Academic Competency Pills */}
                  <div className="pt-2 space-y-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-(--color-muted) block">
                      Core Academic Disciplines
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Software Engineering",
                        "Distributed Systems",
                        "Cloud Infrastructure",
                        "Relational Databases",
                        "Algorithms & Data Structures",
                        "Computer Networks",
                      ].map((topic) => (
                        <span
                          key={topic}
                          className="text-xs font-mono px-3.5 py-1.5 rounded-full bg-(--color-surface-raised) text-(--color-fg)"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </AnimatedContent>
          );
        })}
      </div>
    </section>
  );
};
