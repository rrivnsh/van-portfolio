import { useState, useEffect, lazy, Suspense } from "react";
import { useTranslation } from "react-i18next";
import {
  ArrowDownRight,
  Mail,
  FileDown,
  MapPin,
  Award,
  Sparkles,
  Zap,
  ShieldCheck,
  Code2,
  GraduationCap,
} from "lucide-react";
import {
  FadeContent,
  TrueFocus,
  ScrollVelocity,
  ScrollStack,
  ScrollStackItem,
  StarBorder,
} from "@/components/bits";

const SoftAurora = lazy(() => import("@/components/bits/SoftAurora"));
const MagicRings = lazy(() => import("@/components/bits/MagicRings"));
const ReflectiveCard = lazy(() => import("@/components/bits/ReflectiveCard"));

import cvEn from "@/assets/cv/CV_M Rivan Sahronie.pdf";
import cvId from "@/assets/cv/CV_Muhamad Rivan Sahronie.pdf";

interface OverviewSectionProps {
  onNavigateSection?: (sectionId: string) => void;
}

export const OverviewSection = ({ onNavigateSection }: OverviewSectionProps) => {
  const { t, i18n } = useTranslation();

  const focusDomains = [
    { title: t("hero.focus_frontend", "Frontend Development"), tag: "React & Vue" },
    { title: t("hero.focus_backend", "Backend & REST APIs"), tag: "Node.js & Laravel" },
    { title: t("hero.focus_fullstack", "Full-Stack Web Apps"), tag: "TypeScript" },
    { title: t("hero.focus_cloud", "Cloud & Deployment"), tag: "GCP & Docker" },
  ];

  const [currentFocusIndex, setCurrentFocusIndex] = useState(0);
  const [fadeState, setFadeState] = useState<"in" | "out">("in");
  const [mountAurora, setMountAurora] = useState(false);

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

    if ("requestIdleCallback" in window) {
      const id = (
        window as unknown as {
          requestIdleCallback: (
            cb: () => void,
            opts: { timeout: number }
          ) => number;
        }
      ).requestIdleCallback(() => setMountAurora(true), { timeout: 2000 });
      return () => {
        if ("cancelIdleCallback" in window) {
          (
            window as unknown as { cancelIdleCallback: (id: number) => void }
          ).cancelIdleCallback(id);
        }
      };
    } else {
      const timer = setTimeout(() => setMountAurora(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setFadeState("out");
      setTimeout(() => {
        setCurrentFocusIndex((prev) => (prev + 1) % focusDomains.length);
        setFadeState("in");
      }, 300);
    }, 3200);
    return () => clearInterval(timer);
  }, [focusDomains.length]);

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
      title: t("overview.pillar1_title", "Clarity & Simplicity"),
      icon: <Code2 className="w-4 h-4 text-sky-400" />,
      tagline: t("overview.pillar1_tagline", "Clear logic over clever tricks"),
      description: t(
        "overview.pillar1_desc",
        "Writing straightforward, readable code that teammates can easily understand, maintain, and build upon without unnecessary abstraction or complexity."
      ),
      focus: t("overview.pillar1_focus", "KISS · Readable Code · Maintainability"),
    },
    {
      id: 1,
      number: "02",
      title: t("overview.pillar2_title", "Attentive Craft"),
      icon: <Zap className="w-4 h-4 text-emerald-400" />,
      tagline: t("overview.pillar2_tagline", "Focusing on user details"),
      description: t(
        "overview.pillar2_desc",
        "Caring about responsive layouts, comfortable loading states, and smooth interactions so the software feels dependable in real daily use."
      ),
      focus: t("overview.pillar2_focus", "Responsiveness · Flow · Polished Details"),
    },
    {
      id: 2,
      number: "03",
      title: t("overview.pillar3_title", "Continuous Growth"),
      icon: <ShieldCheck className="w-4 h-4 text-amber-400" />,
      tagline: t("overview.pillar3_tagline", "Always learning, open to feedback"),
      description: t(
        "overview.pillar3_desc",
        "Treating software engineering as a continuous craft. Welcoming constructive code reviews, staying curious about new tools, and steadily improving project by project."
      ),
      focus: t("overview.pillar3_focus", "Curiosity · Code Reviews · Steady Growth"),
    },
  ];

  return (
    <section id="hero" className="w-full space-y-20 sm:space-y-28 lg:space-y-36 scroll-mt-28 relative">
      {/* Full-width 100vw SoftAurora Celestial Ribbon Canvas (Borderless, Edge-to-Edge) */}
      <div className="absolute left-1/2 -translate-x-1/2 w-[100vw] max-w-[100vw] pointer-events-none z-0 -top-24 h-[840px] overflow-hidden select-none">
        {mountAurora && (
          <Suspense fallback={null}>
            <SoftAurora
              speed={0.45}
              scale={1.5}
              brightness={0.72}
              color1="#38bdf8"
              color2="#c084fc"
              bandHeight={0.52}
              bandSpread={1.2}
              enableMouseInteraction={true}
              mouseInfluence={0.2}
              clickPulse={true}
              lightMode={false}
              opacity={0.62}
            />
          </Suspense>
        )}
        {/* Soft edge masks & seamless bottom fade to pure background */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-(--color-bg)" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-(--color-bg) to-transparent" />
        <div className="absolute inset-y-0 left-0 w-28 sm:w-60 bg-gradient-to-r from-(--color-bg) to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-28 sm:w-60 bg-gradient-to-l from-(--color-bg) to-transparent pointer-events-none z-10" />
      </div>

      {/* Hero Header Area */}
      <div className="min-h-[75vh] flex flex-col justify-between pt-6 sm:pt-10 md:pt-12 relative z-10">
        {/* Top Badges */}
        <FadeContent effect="fade" duration={0.6} trigger="mount" delay={0.05}>
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-(--color-surface-raised)/80 backdrop-blur-xs text-(--color-fg) font-medium shadow-xs">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" aria-hidden="true" />
              <span>{t("hero.available")}</span>
            </div>

            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-(--color-surface-raised)/80 backdrop-blur-xs text-(--color-muted) font-mono shadow-xs">
              <MapPin className="w-3.5 h-3.5 text-(--color-fg)" aria-hidden="true" />
              <span>Bandung, Indonesia</span>
            </div>

            <div className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-(--color-surface-raised)/80 backdrop-blur-xs text-(--color-muted) font-mono shadow-xs">
              <Award className="w-3.5 h-3.5 text-amber-500" />
              <span>Best Capstone Product · Bangkit '24</span>
            </div>
          </div>
        </FadeContent>

        {/* Massive Editorial Headline with TrueFocus */}
        <div className="py-10 sm:py-14 md:py-16">
          <TrueFocus
            sentence={t("hero.headline", "Building Clean, Dependable Web Applications.")}
            manualMode={true}
            focusStyle="brackets"
            borderColor="var(--color-fg)"
            cornerSize={20}
            borderWidth={2}
            blurAmount={0}
            unfocusedOpacity={0.85}
            className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] font-normal tracking-normal text-(--color-fg) leading-[1.05]"
          />
        </div>

        {/* Split Details & Actions - Perfectly Balanced & Aligned Side by Side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch pt-8 sm:pt-10">
          {/* Left Meta Column: Refined Engineering Dossier & Capability Card */}
          <div className="lg:col-span-5 p-6 sm:p-7 rounded-3xl bg-neutral-900/70 border border-white/[0.08] backdrop-blur-md flex flex-col justify-between shadow-[0_16px_48px_-12px_rgba(0,0,0,0.6)] space-y-4">
            {/* Header: Pulsing status & dynamic domain tech badge */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 shrink-0">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-emerald-400 font-medium">
                  {t("hero.focus_stack_badge", "Focus & Stack")}
                </span>
              </div>
              <div
                className={`transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  fadeState === "in"
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-1 pointer-events-none"
                }`}
              >
                <span className="text-xs font-mono text-emerald-400/90 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20 shrink-0">
                  {focusDomains[currentFocusIndex].tag}
                </span>
              </div>
            </div>

            {/* Rotating Engineering Focus Title - Full Width Editorial Heading */}
            <div className="py-1">
              <div
                className={`transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  fadeState === "in"
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 -translate-y-1 pointer-events-none"
                }`}
              >
                <h3 className="font-serif text-2xl sm:text-3xl text-white tracking-tight leading-tight">
                  {focusDomains[currentFocusIndex].title}
                </h3>
              </div>
            </div>

            {/* Structured Stack Matrix Chips */}
            <div className="space-y-2 pt-1">
              <div className="flex items-center justify-between text-[10px] font-mono uppercase tracking-widest text-(--color-muted)">
                <span>{t("hero.core_stack", "Core Stack")}</span>
                <span className="text-emerald-400/80">{t("hero.web_cloud", "Web & Cloud")}</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                <div className="px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.06] hover:border-white/[0.08] transition-all space-y-0.5 group">
                  <span className="text-[10px] font-mono text-(--color-muted) block uppercase tracking-wider">
                    {t("hero.stack_client", "Client / UI")}
                  </span>
                  <span className="text-xs font-mono font-medium text-white block">Vue · React · TS</span>
                </div>
                <div className="px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.06] hover:border-white/[0.08] transition-all space-y-0.5 group">
                  <span className="text-[10px] font-mono text-(--color-muted) block uppercase tracking-wider">
                    {t("hero.stack_backend", "Backend / API")}
                  </span>
                  <span className="text-xs font-mono font-medium text-white block">Node · Laravel · REST</span>
                </div>
                <div className="px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.06] hover:border-white/[0.08] transition-all space-y-0.5 group">
                  <span className="text-[10px] font-mono text-(--color-muted) block uppercase tracking-wider">
                    {t("hero.stack_data", "Data & Cloud")}
                  </span>
                  <span className="text-xs font-mono font-medium text-white block">PostgreSQL · GCP</span>
                </div>
                <div className="px-4 py-3 rounded-2xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.06] hover:border-white/[0.08] transition-all space-y-0.5 group">
                  <span className="text-[10px] font-mono text-(--color-muted) block uppercase tracking-wider">
                    {t("hero.stack_styling", "Styling & Engine")}
                  </span>
                  <span className="text-xs font-mono font-medium text-white block">Tailwind · Inertia</span>
                </div>
              </div>
            </div>

            {/* Academic & Foundation Footer */}
            <div className="pt-2 flex items-center justify-between text-xs font-mono text-(--color-muted)">
              <span className="flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t("hero.informatics_unpas", "Informatics · Univ. Pasundan")}</span>
              </span>
              <span className="text-[11px] text-amber-400 font-medium">Bangkit '24</span>
            </div>
          </div>

          {/* Right Narrative & CTAs - Perfectly Aligned at Top and Bottom Baselines */}
          <div className="lg:col-span-7 p-6 sm:p-7 rounded-3xl bg-neutral-900/50 border border-white/[0.06] backdrop-blur-md flex flex-col justify-between shadow-[0_16px_48px_-12px_rgba(0,0,0,0.5)] space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-wider text-sky-400 font-medium inline-flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse" />
                  {t("hero.title_badge", "Web Developer & Software Engineer")}
                </span>
                <span className="text-xs font-mono text-emerald-400/90 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                  {t("hero.fullstack_badge", "Full-Stack Focus")}
                </span>
              </div>

              <p className="text-base sm:text-lg md:text-xl font-normal text-zinc-200 leading-relaxed">
                {t(
                  "hero.statement",
                  "Web developer based in Bandung. I build interfaces with React and Vue, develop REST APIs with Node.js and Laravel, and deploy web applications to cloud platforms."
                )}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 text-xs font-mono text-(--color-muted) pt-1">
                <span className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.06] text-white/90">
                  React & Vue.js
                </span>
                <span className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.06] text-white/90">
                  Node.js & Laravel
                </span>
                <span className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.06] text-white/90">
                  REST APIs & Cloud
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-5 mt-auto">
              <StarBorder
                as="button"
                onClick={() => handleNavigate("work")}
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
                className="w-full sm:w-auto justify-center font-semibold text-sm px-6 py-3.5 shadow-md active:scale-[0.98] transition-all duration-200"
              >
                <span>{t("hero.cta_work", "See My Work")}</span>
                <ArrowDownRight className="w-4 h-4 text-black" aria-hidden="true" />
              </StarBorder>

              <StarBorder
                as="button"
                onClick={() => handleNavigate("contact")}
                color="#10b981"
                trailColor="#059669"
                radius={9999}
                duration={4}
                stars={1}
                glow={0.4}
                hover="lap"
                clickPulse={true}
                backgroundColor="rgba(255, 255, 255, 0.05)"
                borderColor="rgba(255, 255, 255, 0.12)"
                textColor="#ffffff"
                className="w-full sm:w-auto justify-center font-semibold text-sm px-5 py-3.5 backdrop-blur-md active:scale-[0.98] transition-all duration-200"
              >
                <Mail className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                <span>{t("hero.cta_contact", "Let's Talk")}</span>
              </StarBorder>

              <StarBorder
                as="a"
                href={cvUrl}
                download={cvFileName}
                color="#a78bfa"
                trailColor="#6366f1"
                radius={9999}
                duration={4.5}
                stars={1}
                glow={0.3}
                hover="reveal"
                clickPulse={true}
                backgroundColor="transparent"
                borderColor="rgba(255, 255, 255, 0.06)"
                textColor="#9ca3af"
                className="w-full sm:w-auto justify-center font-mono text-xs font-semibold tracking-wider px-4 py-3.5 hover:text-white transition-colors duration-200"
              >
                <FileDown className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                <span>{t("hero.cta_cv", "Download CV")} ({i18n.language.toUpperCase()})</span>
              </StarBorder>
            </div>
          </div>
        </div>
      </div>

      {/* Engineering Mindset (Low-profile, Grounded & Authentic) with ScrollStack & ReflectiveCard */}
      <div className="pt-16 sm:pt-20 space-y-10 sm:space-y-12 relative">
        {/* Full-width 100vw MagicRings Breathing Orbital Canvas - Spans Header and all ScrollStack Cards */}
        <div className="absolute left-1/2 -translate-x-1/2 w-[100vw] max-w-[100vw] pointer-events-none z-0 -top-20 -bottom-24 h-[calc(100%+180px)] overflow-hidden select-none">
          {mountAurora && (
            <Suspense fallback={null}>
              <MagicRings
                color="#38bdf8"
                colorTwo="#10b981"
                ringCount={8}
                motion="breathe"
                speed={0.7}
                lineThickness={2.4}
                glow={1.1}
                baseRadius={0.34}
                radiusStep={0.11}
                expansion={0.08}
                taper={1.4}
                rotation={-8}
                tilt={20}
                opacity={0.65}
                followMouse={true}
                mouseInfluence={0.14}
                hoverScale={1.1}
                clickBurst={true}
                theme="dark"
              />
            </Suspense>
          )}
          {/* Soft edge masks (Vertical & Horizontal) */}
          <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-(--color-bg) to-transparent pointer-events-none z-10" />
          <div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-(--color-bg) to-transparent pointer-events-none z-10" />
          <div className="absolute inset-y-0 left-0 w-28 sm:w-60 bg-gradient-to-r from-(--color-bg) to-transparent pointer-events-none z-10" />
          <div className="absolute inset-y-0 right-0 w-28 sm:w-60 bg-gradient-to-l from-(--color-bg) to-transparent pointer-events-none z-10" />
        </div>

        <div className="max-w-2xl space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-widest font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>{t("overview.approach_label", "Working Approach")}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl md:text-5xl font-normal tracking-normal text-white leading-[1.12]">
            {t("overview.approach_heading", "Keep it clear, build what works, and keep learning along the way.")}
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
            {t(
              "overview.approach_desc",
              "A practical, grounded approach to software engineering — focused on writing maintainable code and solving real user needs without unnecessary complexity."
            )}
          </p>
        </div>

        {/* Dynamic 3D ScrollStack with Reflective Cards */}
        <ScrollStack
          useWindowScroll={true}
          stackPosition="18%"
          itemDistance={100}
          itemStackDistance={24}
          itemScale={0.04}
          baseScale={0.92}
          dimAmount={0.2}
          holdDistance={160}
          smoothScroll={false}
          className="pt-2"
        >
          {pillars.map((pillar) => (
            <ScrollStackItem
              key={pillar.id}
              itemClassName="p-0 overflow-hidden bg-transparent border-0 shadow-none min-h-[360px] sm:min-h-[380px]"
            >
              {mountAurora ? (
                <Suspense
                  fallback={
                    <div className="w-full min-h-[360px] sm:min-h-[380px] rounded-3xl bg-neutral-900/90 border border-white/[0.08]" />
                  }
                >
                  <ReflectiveCard
                    width="100%"
                    height="auto"
                    radius={24}
                    theme="dark"
                    metalness={0.65}
                    roughness={0.32}
                    blurStrength={6}
                    shine={0.85}
                    glare={0.4}
                    enableTilt={false}
                    tiltStrength={0}
                    className="w-full min-h-[360px] sm:min-h-[380px]"
                  >
                    <div className="flex flex-col justify-between h-full min-h-[330px] sm:min-h-[340px] p-6 sm:p-8 space-y-6 sm:space-y-7">
                      {/* Top Bar: Icon, Tagline, Number */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="p-2 sm:p-2.5 rounded-xl sm:rounded-2xl bg-white/[0.06] border border-white/[0.08] shrink-0">
                            {pillar.icon}
                          </div>
                          <span className="text-[10px] sm:text-xs font-mono text-emerald-400 font-medium px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 whitespace-nowrap shrink-0">
                            {pillar.tagline}
                          </span>
                        </div>
                        <span className="font-serif text-3xl sm:text-5xl font-normal text-white/35 tabular-nums select-none shrink-0 pl-2">
                          {pillar.number}
                        </span>
                      </div>

                      {/* Body Content */}
                      <div className="space-y-2.5 py-1">
                        <h3 className="font-serif text-2xl sm:text-4xl text-white tracking-normal">
                          {pillar.title}
                        </h3>
                        <p className="text-sm sm:text-lg text-(--color-muted) leading-relaxed font-light max-w-3xl">
                          {pillar.description}
                        </p>
                      </div>

                      {/* Footer: Focus tag */}
                      <div className="pt-3 sm:pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-t border-white/[0.08] text-xs font-mono text-(--color-muted)">
                        <span className="uppercase tracking-wider text-[10px] sm:text-[11px]">{t("overview.core_focus", "Core Focus")}</span>
                        <span className="text-white font-medium text-[10px] sm:text-xs px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-white/[0.04] border border-white/[0.06] max-w-full truncate">{pillar.focus}</span>
                      </div>
                    </div>
                  </ReflectiveCard>
                </Suspense>
              ) : (
                <div className="w-full min-h-[360px] sm:min-h-[380px] rounded-3xl bg-neutral-900/90 border border-white/[0.08] backdrop-blur-md">
                  <div className="flex flex-col justify-between h-full min-h-[330px] sm:min-h-[340px] p-6 sm:p-8 space-y-6 sm:space-y-7">
                    {/* Top Bar: Icon, Tagline, Number */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="p-2 sm:p-2.5 rounded-xl sm:rounded-2xl bg-white/[0.06] border border-white/[0.08] shrink-0">
                          {pillar.icon}
                        </div>
                        <span className="text-[10px] sm:text-xs font-mono text-emerald-400 font-medium px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 whitespace-nowrap shrink-0">
                          {pillar.tagline}
                        </span>
                      </div>
                      <span className="font-serif text-3xl sm:text-5xl font-normal text-white/35 tabular-nums select-none shrink-0 pl-2">
                        {pillar.number}
                      </span>
                    </div>

                    {/* Body Content */}
                    <div className="space-y-2.5 py-1">
                      <h3 className="font-serif text-2xl sm:text-4xl text-white tracking-normal">
                        {pillar.title}
                      </h3>
                      <p className="text-sm sm:text-lg text-(--color-muted) leading-relaxed font-light max-w-3xl">
                        {pillar.description}
                      </p>
                    </div>

                    {/* Footer: Focus tag */}
                    <div className="pt-3 sm:pt-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-t border-white/[0.08] text-xs font-mono text-(--color-muted)">
                      <span className="uppercase tracking-wider text-[10px] sm:text-[11px]">{t("overview.core_focus", "Core Focus")}</span>
                      <span className="text-white font-medium text-[10px] sm:text-xs px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full bg-white/[0.04] border border-white/[0.06] max-w-full truncate">{pillar.focus}</span>
                    </div>
                  </div>
                </div>
              )}
            </ScrollStackItem>
          ))}
        </ScrollStack>
      </div>

      {/* Dynamic Velocity Marquee Ribbon */}
      <div className="py-6 overflow-hidden">
        <ScrollVelocity
          texts={[
            t(
              "overview.marquee",
              "FRONTEND DEVELOPMENT · BACKEND & REST APIS · CLOUD DEPLOYMENTS · RESPONSIVE WEB APPS"
            ),
          ]}
          velocity={35}
          className="font-mono text-xs sm:text-sm tracking-[0.3em] text-(--color-muted) uppercase px-8"
          separator="·"
          fadeEdges={true}
        />
      </div>
    </section>
  );
};
export default OverviewSection;
