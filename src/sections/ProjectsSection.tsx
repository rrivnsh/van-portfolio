import { useState, useRef } from "react";
import { useTranslation } from "react-i18next";
import {
  Github,
  Award,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";
import { projectsData, type ProjectData } from "@/config";
import { ProjectDetailModal } from "@/components/ProjectDetailModal";
import { AnimatedContent, FadeContent, StarBorder, LaserFlow } from "@/components/bits";

export const ProjectsSection = () => {
  const { t } = useTranslation();
  const [activeModalProject, setActiveModalProject] = useState<ProjectData | null>(null);

  const tavioCardRef = useRef<HTMLDivElement>(null);
  const babygrowthCardRef = useRef<HTMLDivElement>(null);
  const sixsafeCardRef = useRef<HTMLDivElement>(null);
  const moreProjectsRef = useRef<HTMLDivElement>(null);

  const tavio = projectsData[0]; // Tavio.id
  const babygrowth = projectsData[1]; // BabyGrowth
  const sixsafe = projectsData[2]; // Sixsafe.id
  const apotek = projectsData[3]; // Apotek Doctor M+
  const ewastepas = projectsData[4]; // EWastepas

  return (
    <section id="work" className="w-full space-y-20 sm:space-y-28 lg:space-y-36 scroll-mt-28 relative">
      {/* Header - High Z-Index & Drop Shadow so background never slices text */}
      <FadeContent effect="fade" duration={0.6} trigger="mount">
        <div className="relative z-20 flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-mono text-amber-400 tracking-wider font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" aria-hidden="true" />
              <span>{t("projects.label", "SELECTED WORK")}</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-6xl md:text-7xl font-normal text-white tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]">
              {t("projects.heading", "Featured Systems & Products")}
            </h2>
          </div>

          <p className="max-w-md text-sm sm:text-base text-zinc-300 leading-relaxed font-normal drop-shadow-[0_2px_8px_rgba(0,0,0,0.9)]">
            {t(
              "projects.intro",
              "A curated collection of production web applications, scalable cloud backends, and award-winning solutions."
            )}
          </p>
        </div>
      </FadeContent>

      {/* =========================================================================
          WATERFALL STAGE 01: Tavio.id (Visual Left, Story Right)
          ========================================================================= */}
      <div className="relative">
        {/* Full-width LaserFlow Illuminator on Tavio */}
        <div className="absolute left-1/2 -translate-x-1/2 w-screen pointer-events-none z-0 -top-24 -bottom-28 overflow-hidden select-none">
          <LaserFlow
            surfaceRef={tavioCardRef}
            color="#38bdf8"
            beamPosition={0.28}
            intensity={1.8}
            flare={1.5}
            spread={1.5}
            spill={1.0}
            fog={0.25}
            dust={1.6}
            streaks={1.5}
            dots={1}
            pulse={1.5}
            speed={1.0}
            intro={true}
            theme="dark"
            mouseInteraction={true}
          />
          {/* Seamless gradient edge transitions */}
          <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-(--color-bg) to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-(--color-bg) to-transparent" />
        </div>

        <AnimatedContent distance={50} direction="vertical" duration={0.8} ease="power3.out" threshold={0.1}>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Visual Media */}
            <div
              ref={tavioCardRef}
              onClick={() => setActiveModalProject(tavio)}
              className="lg:col-span-7 group relative rounded-3xl overflow-hidden aspect-[16/10] bg-(--color-surface-raised) cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <img
                src={tavio.image}
                alt={tavio.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-mono text-white/90">
                <span className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-md">
                  {tavio.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-md">
                  {tavio.year}
                </span>
              </div>
            </div>

            {/* Narrative & Context */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-500 block">
                  01 · Production E-Commerce Platform
                </span>
                <h3 className="font-serif text-4xl sm:text-5xl font-normal text-white leading-tight">
                  {tavio.title}
                </h3>
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                  <span>Role: <strong className="text-white">{tavio.role}</strong></span>
                  <span>·</span>
                  <span>{tavio.year}</span>
                </div>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-zinc-300 font-normal">
                {t(tavio.desc)}
              </p>

              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                {t("data.tavio_contribution")}
              </p>

              {/* Metrics chips */}
              {tavio.metrics && (
                <div className="grid grid-cols-3 gap-2.5 pt-1">
                  {tavio.metrics.map((m) => (
                    <div key={m.label} className="p-3 rounded-2xl bg-(--color-surface-raised)/70 space-y-1">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-(--color-muted) block">
                        {m.label}
                      </span>
                      <span className="font-mono text-xs sm:text-sm font-semibold text-(--color-fg) block">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="space-y-2 pt-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-(--color-muted) block">
                  Core Technologies
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {tavio.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-3 py-1.5 rounded-full bg-(--color-surface-raised) text-(--color-fg)"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {tavio.link && (
                  <StarBorder
                    as="a"
                    href={tavio.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    color="#38bdf8"
                    trailColor="#818cf8"
                    radius={9999}
                    duration={3.5}
                    stars={1}
                    glow={0.5}
                    hover="brighten"
                    clickPulse={true}
                    backgroundColor="#ffffff"
                    textColor="#000000"
                    className="font-semibold text-xs px-6 py-3 shadow-xs hover:scale-[1.02] active:scale-[0.98] transition-transform duration-200"
                  >
                    <span>Visit Live Platform</span>
                    <ArrowUpRight className="w-4 h-4 text-black" />
                  </StarBorder>
                )}
                <StarBorder
                  as="button"
                  onClick={() => setActiveModalProject(tavio)}
                  color="#10b981"
                  trailColor="#059669"
                  radius={9999}
                  duration={4}
                  stars={1}
                  glow={0.4}
                  hover="lap"
                  clickPulse={true}
                  backgroundColor="rgba(255, 255, 255, 0.05)"
                  borderColor="rgba(255, 255, 255, 0.1)"
                  textColor="#ffffff"
                  className="text-xs font-semibold px-5 py-3 backdrop-blur-md hover:scale-[1.02] active:scale-[0.98] transition-transform duration-200"
                >
                  Full Case Study
                </StarBorder>
              </div>
            </div>
          </div>
        </AnimatedContent>
      </div>

      {/* =========================================================================
          WATERFALL STAGE 02: BabyGrowth (Story Left, Visual Right)
          ========================================================================= */}
      <div className="relative">
        {/* Full-width LaserFlow Illuminator on BabyGrowth */}
        <div className="absolute left-1/2 -translate-x-1/2 w-screen pointer-events-none z-0 -top-36 -bottom-28 overflow-hidden select-none">
          <LaserFlow
            surfaceRef={babygrowthCardRef}
            color="#10b981"
            beamPosition={0.72}
            intensity={1.8}
            flare={1.5}
            spread={1.5}
            spill={1.0}
            fog={0.25}
            dust={1.6}
            streaks={1.5}
            dots={1}
            pulse={1.5}
            speed={1.0}
            intro={true}
            theme="dark"
            mouseInteraction={true}
          />
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-(--color-bg) to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-(--color-bg) to-transparent" />
        </div>

        <AnimatedContent distance={50} direction="vertical" duration={0.8} ease="power3.out" threshold={0.1}>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Narrative & Context */}
            <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-500 text-xs font-mono font-medium">
                  <Award className="w-3.5 h-3.5" />
                  <span>Best Capstone Product · Bangkit '24</span>
                </div>
                <span className="text-[11px] font-mono uppercase tracking-widest text-indigo-400 block pt-1">
                  02 · Cloud Backend & AI Recommendation
                </span>
                <h3 className="font-serif text-4xl sm:text-5xl font-normal text-white leading-tight">
                  {babygrowth.title}
                </h3>
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                  <span>Role: <strong className="text-white">{babygrowth.role}</strong></span>
                  <span>·</span>
                  <span>{babygrowth.year}</span>
                </div>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-zinc-300 font-normal">
                {t(babygrowth.desc)}
              </p>

              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                {t("data.babygrowth_contribution")}
              </p>

              {/* Metrics chips */}
              {babygrowth.metrics && (
                <div className="grid grid-cols-3 gap-2.5 pt-1">
                  {babygrowth.metrics.map((m) => (
                    <div key={m.label} className="p-3 rounded-2xl bg-(--color-surface-raised)/70 space-y-1">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-(--color-muted) block">
                        {m.label}
                      </span>
                      <span className="font-mono text-xs sm:text-sm font-semibold text-(--color-fg) block">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="space-y-2 pt-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-(--color-muted) block">
                  Cloud & Backend Stack
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {babygrowth.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-3 py-1.5 rounded-full bg-(--color-surface-raised) text-(--color-fg)"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {babygrowth.repo && (
                  <StarBorder
                    as="a"
                    href={babygrowth.repo}
                    target="_blank"
                    rel="noopener noreferrer"
                    color="#f59e0b"
                    trailColor="#d97706"
                    radius={9999}
                    duration={3.5}
                    stars={1}
                    glow={0.5}
                    hover="brighten"
                    clickPulse={true}
                    backgroundColor="#ffffff"
                    textColor="#000000"
                    className="font-semibold text-xs px-6 py-3 shadow-xs hover:scale-[1.02] active:scale-[0.98] transition-transform duration-200"
                  >
                    <Github className="w-4 h-4 text-black" />
                    <span>View GitHub Repo</span>
                    <ArrowUpRight className="w-4 h-4 text-black" />
                  </StarBorder>
                )}
                <StarBorder
                  as="button"
                  onClick={() => setActiveModalProject(babygrowth)}
                  color="#10b981"
                  trailColor="#059669"
                  radius={9999}
                  duration={4}
                  stars={1}
                  glow={0.4}
                  hover="lap"
                  clickPulse={true}
                  backgroundColor="rgba(255, 255, 255, 0.05)"
                  borderColor="rgba(255, 255, 255, 0.1)"
                  textColor="#ffffff"
                  className="text-xs font-semibold px-5 py-3 backdrop-blur-md hover:scale-[1.02] active:scale-[0.98] transition-transform duration-200"
                >
                  Architecture & Details
                </StarBorder>
              </div>
            </div>

            {/* Visual Media */}
            <div
              ref={babygrowthCardRef}
              onClick={() => setActiveModalProject(babygrowth)}
              className="lg:col-span-7 group relative rounded-3xl overflow-hidden aspect-[16/10] bg-(--color-surface-raised) cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300 order-1 lg:order-2"
            >
              <img
                src={babygrowth.image}
                alt={babygrowth.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-mono text-white/90">
                <span className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-md">
                  {babygrowth.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-md">
                  Top Distinction (200+ Teams)
                </span>
              </div>
            </div>
          </div>
        </AnimatedContent>
      </div>

      {/* =========================================================================
          WATERFALL STAGE 03: SixSafe.id (Visual Left, Story Right)
          ========================================================================= */}
      <div className="relative">
        {/* Full-width LaserFlow Illuminator on SixSafe */}
        <div className="absolute left-1/2 -translate-x-1/2 w-screen pointer-events-none z-0 -top-36 -bottom-28 overflow-hidden select-none">
          <LaserFlow
            surfaceRef={sixsafeCardRef}
            color="#6366f1"
            beamPosition={0.28}
            intensity={1.8}
            flare={1.5}
            spread={1.5}
            spill={1.0}
            fog={0.25}
            dust={1.6}
            streaks={1.5}
            dots={1}
            pulse={1.5}
            speed={1.0}
            intro={true}
            theme="dark"
            mouseInteraction={true}
          />
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-(--color-bg) to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-(--color-bg) to-transparent" />
        </div>

        <AnimatedContent distance={50} direction="vertical" duration={0.8} ease="power3.out" threshold={0.1}>
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Visual Media */}
            <div
              ref={sixsafeCardRef}
              onClick={() => setActiveModalProject(sixsafe)}
              className="lg:col-span-7 group relative rounded-3xl overflow-hidden aspect-[16/10] bg-(--color-surface-raised) cursor-pointer shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <img
                src={sixsafe.image}
                alt={sixsafe.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-mono text-white/90">
                <span className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-md">
                  {sixsafe.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-black/40 backdrop-blur-md">
                  {sixsafe.year}
                </span>
              </div>
            </div>

            {/* Narrative & Context */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-widest text-emerald-400 block">
                  03 · Cybersecurity Training Portal
                </span>
                <h3 className="font-serif text-4xl sm:text-5xl font-normal text-white leading-tight">
                  {sixsafe.title}
                </h3>
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                  <span>Role: <strong className="text-white">{sixsafe.role}</strong></span>
                  <span>·</span>
                  <span>{sixsafe.year}</span>
                </div>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-zinc-300 font-normal">
                {t(sixsafe.desc)}
              </p>

              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                {t("data.sixsafe_contribution")}
              </p>

              {/* Metrics chips */}
              {sixsafe.metrics && (
                <div className="grid grid-cols-3 gap-2.5 pt-1">
                  {sixsafe.metrics.map((m) => (
                    <div key={m.label} className="p-3 rounded-2xl bg-(--color-surface-raised)/70 space-y-1">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-(--color-muted) block">
                        {m.label}
                      </span>
                      <span className="font-mono text-xs sm:text-sm font-semibold text-(--color-fg) block">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              <div className="space-y-2 pt-1">
                <span className="text-[10px] font-mono uppercase tracking-wider text-(--color-muted) block">
                  Core Technologies
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {sixsafe.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-3 py-1.5 rounded-full bg-(--color-surface-raised) text-(--color-fg)"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {sixsafe.link && (
                  <StarBorder
                    as="a"
                    href={sixsafe.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    color="#10b981"
                    trailColor="#34d399"
                    radius={9999}
                    duration={3.5}
                    stars={1}
                    glow={0.5}
                    hover="brighten"
                    clickPulse={true}
                    backgroundColor="#ffffff"
                    textColor="#000000"
                    className="font-semibold text-xs px-6 py-3 shadow-xs hover:scale-[1.02] active:scale-[0.98] transition-transform duration-200"
                  >
                    <span>Visit Live Portal</span>
                    <ArrowUpRight className="w-4 h-4 text-black" />
                  </StarBorder>
                )}
                <StarBorder
                  as="button"
                  onClick={() => setActiveModalProject(sixsafe)}
                  color="#10b981"
                  trailColor="#059669"
                  radius={9999}
                  duration={4}
                  stars={1}
                  glow={0.4}
                  hover="lap"
                  clickPulse={true}
                  backgroundColor="rgba(255, 255, 255, 0.05)"
                  borderColor="rgba(255, 255, 255, 0.1)"
                  textColor="#ffffff"
                  className="text-xs font-semibold px-5 py-3 backdrop-blur-md hover:scale-[1.02] active:scale-[0.98] transition-transform duration-200"
                >
                  Full Details
                </StarBorder>
              </div>
            </div>
          </div>
        </AnimatedContent>
      </div>



      {/* =========================================================================
          WATERFALL STAGE 04 & 05: Apotek Doctor M+ & EWastepas (Dual Grid)
          ========================================================================= */}
      <div className="relative space-y-8">
        <div className="relative z-20 space-y-1.5">
          <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 block font-semibold">
            More Selected Work
          </span>
          <h3 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-white tracking-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]">
            Management Systems & Progressive Web Apps
          </h3>
        </div>

        <div className="relative">
          {/* Full-width LaserFlow Illuminator for More Selected Work Cards */}
          <div className="absolute left-1/2 -translate-x-1/2 w-screen pointer-events-none z-0 -top-20 -bottom-28 overflow-hidden select-none">
            <LaserFlow
              surfaceRef={moreProjectsRef}
              color="#0ea5e9"
              beamPosition={0.5}
              intensity={1.8}
              flare={1.6}
              spread={1.8}
              spill={1.2}
              fog={0.25}
              dust={1.6}
              streaks={1.5}
              dots={1}
              pulse={1.5}
              speed={1.0}
              intro={true}
              theme="dark"
              mouseInteraction={true}
            />
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-(--color-bg) to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-(--color-bg) to-transparent" />
          </div>

          <AnimatedContent distance={40} direction="vertical" duration={0.8} ease="power3.out" stagger={0.15} threshold={0.1}>
            <div ref={moreProjectsRef} className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-8">
            {[apotek, ewastepas].map((proj, idx) => (
              <div
                key={proj.id}
                onClick={() => setActiveModalProject(proj)}
                className="group rounded-3xl bg-(--color-surface)/70 hover:bg-(--color-surface-raised)/90 border border-white/[0.06] p-6 sm:p-8 space-y-5 transition-all cursor-pointer shadow-md hover:shadow-xl backdrop-blur-md"
              >
                <div className="aspect-[16/10] rounded-2xl overflow-hidden bg-(--color-surface-raised) relative">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                  />
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                    <span>0{idx + 4} · {proj.category}</span>
                    <span>{proj.year}</span>
                  </div>

                  <h4 className="font-serif text-2xl sm:text-3xl font-normal text-white">
                    {proj.title}
                  </h4>

                  <p className="text-sm text-zinc-300 leading-relaxed font-normal">
                    {t(proj.desc)}
                  </p>

                  {/* Metrics chips */}
                  {proj.metrics && (
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      {proj.metrics.map((m) => (
                        <div key={m.label} className="p-2.5 rounded-xl bg-(--color-surface-raised)/80 space-y-0.5">
                          <span className="text-[10px] font-mono uppercase tracking-wider text-(--color-muted) block">
                            {m.label}
                          </span>
                          <span className="font-mono text-xs font-semibold text-(--color-fg) block">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.tech.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono px-2.5 py-1 rounded-full bg-(--color-surface-raised) text-(--color-fg)"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </AnimatedContent>
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectDetailModal
        isOpen={!!activeModalProject}
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </section>
  );
};

export default ProjectsSection;
