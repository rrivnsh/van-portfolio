import { lazy, Suspense, useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { experienceData } from "@/config";
import {
  Briefcase,
  Building2,
  Sparkles,
} from "lucide-react";
import { FadeContent } from "@/components/bits";
import { motion } from "motion/react";

const DarkVeil = lazy(() => import("@/components/bits/DarkVeil"));

export const ExperienceSection = () => {
  const { t } = useTranslation();
  const [canRenderVeil, setCanRenderVeil] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isMobile =
      window.matchMedia("(max-width: 768px)").matches ||
      !window.matchMedia("(pointer: fine)").matches;
    if (isMobile) return;
    const isBot =
      /bot|googlebot|crawler|spider|robot|crawling|Chrome-Lighthouse/i.test(
        navigator.userAgent
      );
    if (isBot) return;
    setCanRenderVeil(true);
  }, []);

  return (
    <section id="journey" className="w-full space-y-16 sm:space-y-24 scroll-mt-28 relative">
      {/* Full-width 100vw DarkVeil Atmospheric Canvas - Spans Entire Career Journey Seamlessly */}
      <div className="absolute left-1/2 -translate-x-1/2 w-[100vw] max-w-[100vw] pointer-events-none z-0 -top-28 -bottom-28 h-[calc(100%+220px)] overflow-hidden select-none">
        {canRenderVeil && (
          <Suspense fallback={null}>
            <DarkVeil
              color="#10b981"
              speed={0.35}
              scale={1.0}
              flow={0.8}
              warp={0.12}
              sheen={0.4}
              glow={0.4}
              brightness={1.0}
              opacity={0.65}
              fade={0.6}
              grain={0.02}
              mouseInteraction={true}
              mouseStrength={0.7}
              intro={false}
            />
          </Suspense>
        )}
        {/* Soft edge masks (Vertical & Horizontal to prevent cutoffs on wide screens) */}
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-(--color-bg) to-transparent pointer-events-none z-10" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-(--color-bg) to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 left-0 w-28 sm:w-60 bg-gradient-to-r from-(--color-bg) to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-28 sm:w-60 bg-gradient-to-l from-(--color-bg) to-transparent pointer-events-none z-10" />
      </div>

      {/* Section Header */}
      <FadeContent effect="fade" duration={0.6} trigger="mount">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 relative z-10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs text-emerald-400 font-mono tracking-wider font-semibold">
              <Briefcase className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              <span>{t("journey.label", "EXPERIENCE")}</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-normal text-white tracking-normal">
              {t("journey.heading", "Work Experience")}
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-(--color-surface-raised) text-xs font-mono text-zinc-300">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>
              <strong className="text-white">{experienceData.length}</strong> {t("journey.milestones", "Milestones")}
            </span>
          </div>
        </div>
      </FadeContent>

      {/* Dynamic & Continuous Career Timeline Spine (Scales effortlessly for 1..N milestones) */}
      <div className="relative z-10 space-y-12 sm:space-y-16">
        {/* Continuous Unbroken Fiber-Optic Conduit Spine from First to Last Milestone */}
        <div className="absolute left-[107px] sm:left-[123px] top-[26px] bottom-[36px] w-[2px] pointer-events-none hidden sm:block z-0">
          {/* Base continuous glowing conduit line with subtle emerald aura */}
          <div className="w-full h-full bg-gradient-to-b from-emerald-400/50 via-teal-400/30 to-emerald-400/10 rounded-full" />
          <div className="absolute inset-0 w-full h-full bg-emerald-400/20 blur-[2px]" />

          {/* Continuous cascading laser energy pulses traveling down the career journey */}
          <motion.div
            animate={{ y: ["-10%", "105%"] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-0 left-[-2px] w-[6px] h-40 bg-gradient-to-b from-transparent via-emerald-300 to-transparent blur-[1px] rounded-full"
          />
          <motion.div
            animate={{ y: ["-10%", "105%"] }}
            transition={{
              duration: 4.5,
              repeat: Infinity,
              ease: "linear",
              delay: 2.25,
            }}
            className="absolute top-0 left-[-2px] w-[6px] h-40 bg-gradient-to-b from-transparent via-teal-300 to-transparent blur-[1px] rounded-full"
          />
        </div>

        {experienceData.map((exp, idx) => {
          const num = String(idx + 1).padStart(2, "0");
          const isLatest = idx === 0;

          return (
            <FadeContent
              key={exp.id}
              effect="fade"
              duration={0.6}
              trigger="mount"
              delay={idx * 0.1}
            >
              <div
                className={`group relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start p-6 sm:p-8 -mx-4 sm:-mx-8 rounded-3xl transition-all duration-500 hover:bg-neutral-900/40 hover:backdrop-blur-xs border border-transparent hover:border-white/[0.05] hover:shadow-[0_16px_48px_-12px_rgba(0,0,0,0.5)] ${
                  idx !== 0 ? "mt-4 sm:mt-8" : ""
                }`}
              >
                {/* Left Column: Number + Ethereal Glow + Luminous Node + Period + Organization */}
                <div className="lg:col-span-4 space-y-4 relative z-10">
                  <div className="flex items-center gap-3">
                    {/* Fixed-width number container with diffuse radial halo */}
                    <div className="w-20 sm:w-24 relative flex items-center justify-start shrink-0">
                      <div className="absolute -inset-8 bg-radial from-emerald-500/15 via-teal-500/5 to-transparent blur-2xl rounded-full pointer-events-none group-hover:from-emerald-500/30 transition-all duration-700" />
                      <span className="font-serif text-6xl sm:text-7xl md:text-8xl font-normal text-white/25 group-hover:text-white/80 leading-none select-none transition-all duration-500 tabular-nums">
                        {num}
                      </span>
                    </div>

                    {/* Luminous Timeline Beacon Node */}
                    <div className="relative flex items-center justify-center shrink-0 w-8 h-8">
                      {isLatest ? (
                        <>
                          <span className="absolute w-8 h-8 rounded-full bg-emerald-400/25 animate-ping [animation-duration:2.8s] pointer-events-none" />
                          <span className="absolute w-6 h-6 rounded-full bg-emerald-400/30 blur-xs pointer-events-none" />
                          <span className="relative w-3.5 h-3.5 rounded-full bg-emerald-400 shadow-[0_0_16px_#34d399] ring-4 ring-(--color-bg) group-hover:shadow-[0_0_24px_#34d399] transition-all duration-300" />
                        </>
                      ) : (
                        <>
                          <span className="absolute w-6 h-6 rounded-full bg-teal-400/20 blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                          <span className="relative w-3.5 h-3.5 rounded-full bg-neutral-800 border-2 border-emerald-400/60 shadow-[0_0_10px_rgba(52,211,153,0.3)] ring-4 ring-(--color-bg) group-hover:bg-emerald-400 group-hover:border-emerald-300 group-hover:shadow-[0_0_20px_#34d399] transition-all duration-300" />
                        </>
                      )}
                    </div>

                    {/* Connector Bridge */}
                    <div className="hidden sm:block w-3 h-[1px] bg-gradient-to-r from-emerald-400/60 to-emerald-400/10 shrink-0" />

                    {/* Period tag */}
                    <span className="text-xs font-mono text-emerald-400/90 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 shadow-xs group-hover:border-emerald-400/40 transition-colors">
                      {t(exp.period)}
                    </span>
                  </div>

                  <div className="space-y-1.5 pt-2">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400/90 block font-medium">
                      {exp.sector ? t(exp.sector) : "Organization"}
                    </span>
                    <div className="flex items-center gap-2 text-base sm:text-lg font-semibold text-(--color-fg) group-hover:text-white transition-colors">
                      <Building2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{t(exp.company)}</span>
                    </div>
                  </div>
                </div>

                {/* Right Column: Role Title + Narrative Impact + Key Achievements + Tech Stack */}
                <div className="lg:col-span-8 space-y-6 relative z-10">
                  <div className="space-y-2">
                    <h3 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal text-white leading-tight group-hover:text-emerald-300 transition-colors duration-500">
                      {t(exp.role)}
                    </h3>
                  </div>

                  <p className="text-sm sm:text-base md:text-lg leading-relaxed text-zinc-300 font-normal">
                    {t(exp.desc)}
                  </p>

                  {/* Key Deliverables & Achievements Highlights */}
                  {exp.highlights && exp.highlights.length > 0 && (
                    <div className="space-y-3 pt-3">
                      <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 block font-semibold">
                        {t("journey.deliverables_heading", "Key Deliverables & Scope")}
                      </span>
                      <ul className="space-y-3 text-sm sm:text-[15px] text-zinc-300 font-normal">
                        {exp.highlights.map((hlKey, hlIdx) => (
                          <li key={hlIdx} className="flex items-start gap-3.5 group/item">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0 shadow-[0_0_8px_#34d399] group-hover/item:scale-135 transition-transform duration-200" />
                            <span className="leading-relaxed group-hover/item:text-white transition-colors duration-200">
                              {t(hlKey)}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Tech competency pills */}
                  {exp.tech && exp.tech.length > 0 && (
                    <div className="pt-3 space-y-2.5">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-(--color-muted) block">
                        {t("journey.technologies_heading", "Core Technologies & Focus")}
                      </span>
                      <div className="flex flex-wrap gap-2.5">
                        {exp.tech.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs font-mono px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.06] text-(--color-muted) hover:bg-emerald-500/10 hover:border-emerald-500/30 hover:text-emerald-300 transition-colors duration-200 cursor-default"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </FadeContent>
          );
        })}
      </div>
    </section>
  );
};

export default ExperienceSection;
