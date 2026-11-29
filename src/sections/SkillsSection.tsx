import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Code2,
  Server,
  Cloud,
  Wrench,
  Cpu,
  Sparkles,
  Layers,
  CheckCircle2,
} from "lucide-react";
import { TechIcon } from "@/components/TechIcons";
import { LogoLoop, FadeContent } from "@/components/bits";
import {
  SiReact,
  SiVuedotjs,
  SiTypescript,
  SiTailwindcss,
  SiLaravel,
  SiNodedotjs,
  SiExpress,
  SiMysql,
  SiPostgresql,
  SiDocker,
  SiGit,
  SiGooglecloud,
  SiFigma,
  SiLinux,
} from "react-icons/si";

export const SkillsSection = () => {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState<number | "all">("all");

  const techLogos = [
    { node: <SiReact aria-hidden="true" />, title: "React", hoverColor: "#61dafb" },
    { node: <SiVuedotjs aria-hidden="true" />, title: "Vue.js", hoverColor: "#42b883" },
    { node: <SiTypescript aria-hidden="true" />, title: "TypeScript", hoverColor: "#3178c6" },
    { node: <SiTailwindcss aria-hidden="true" />, title: "Tailwind CSS", hoverColor: "#38bdf8" },
    { node: <SiLaravel aria-hidden="true" />, title: "Laravel", hoverColor: "#ff2d20" },
    { node: <SiNodedotjs aria-hidden="true" />, title: "Node.js", hoverColor: "#339933" },
    { node: <SiExpress aria-hidden="true" />, title: "Express.js", hoverColor: "#93c5fd" },
    { node: <SiMysql aria-hidden="true" />, title: "MySQL", hoverColor: "#4479a1" },
    { node: <SiPostgresql aria-hidden="true" />, title: "PostgreSQL", hoverColor: "#336791" },
    { node: <SiDocker aria-hidden="true" />, title: "Docker", hoverColor: "#2496ed" },
    { node: <SiGooglecloud aria-hidden="true" />, title: "Google Cloud", hoverColor: "#4285f4" },
    { node: <SiGit aria-hidden="true" />, title: "Git", hoverColor: "#f05032" },
    { node: <SiLinux aria-hidden="true" />, title: "Linux", hoverColor: "#facc15" },
    { node: <SiFigma aria-hidden="true" />, title: "Figma", hoverColor: "#f24e1e" },
  ];

  const domainPillars = [
    {
      id: 1,
      number: "01",
      key: "skills.build",
      title: "Frontend Engineering",
      headline: "Responsive Interfaces & Clean Components",
      description:
        "Building responsive web applications using Vue, React, and TypeScript. Translating Figma designs into clean, accessible, and maintainable UI components.",
      focus: "State Management · Reusable Components · Responsive Layouts",
      icon: <Code2 className="w-5 h-5 text-sky-400" />,
      skills: [
        "Vue.js",
        "React.js",
        "TypeScript",
        "Tailwind CSS",
        "Inertia.js",
        "JavaScript",
        "HTML5 / CSS3",
        "Responsive UI",
      ],
    },
    {
      id: 2,
      number: "02",
      key: "skills.data_apis",
      title: "Backend & APIs",
      headline: "REST Services & Database Management",
      description:
        "Developing RESTful APIs with Node.js, Express, and Laravel. Handling authentication with JWT, input validation, and structured database queries with MySQL and PostgreSQL.",
      focus: "JWT Auth · API Validation · Relational DBs",
      icon: <Server className="w-5 h-5 text-emerald-400" />,
      skills: [
        "Node.js",
        "Laravel",
        "Express.js",
        "RESTful API",
        "JWT Authentication",
        "MySQL",
        "PostgreSQL",
      ],
    },
    {
      id: 3,
      number: "03",
      key: "skills.cloud_devops",
      title: "Cloud & Infrastructure",
      headline: "Cloud Hosting & Container Deployments",
      description:
        "Deploying and managing web applications on Google Cloud Platform and Docker. Setting up virtual machines, cloud storage buckets, and Linux server environments.",
      focus: "Compute Engine · Cloud Storage · Docker Containers",
      icon: <Cloud className="w-5 h-5 text-indigo-400" />,
      skills: [
        "Google Cloud Platform",
        "Compute Engine",
        "Cloud Storage",
        "Docker",
        "Linux",
        "Git",
      ],
    },
    {
      id: 4,
      number: "04",
      key: "skills.tools_support",
      title: "IT Operations & Tooling",
      headline: "Developer Tooling & System Support",
      description:
        "Working daily with Git, Postman, and Vite for modern development workflows. Experienced with LAN network setup, hardware troubleshooting, and office automation.",
      focus: "Git Workflows · Postman APIs · Network & Hardware",
      icon: <Wrench className="w-5 h-5 text-amber-400" />,
      skills: [
        "Figma",
        "Hardware Troubleshooting",
        "Network Configuration",
        "Postman",
        "MS Excel Automation",
        "Vite",
      ],
    },
  ];

  const totalSkillsCount = domainPillars.reduce((acc, p) => acc + p.skills.length, 0);

  const displayedPillars =
    activeCategory === "all"
      ? domainPillars
      : domainPillars.filter((p) => p.id === activeCategory);

  return (
    <section id="capabilities" className="section-cv w-full space-y-12 sm:space-y-16 scroll-mt-28 relative">
      {/* Full-width 100vw Seamless Ambient Accent Atmosphere (Zero Clipping, Zero Cutoffs) */}
      <div className="absolute left-1/2 -translate-x-1/2 w-[100vw] max-w-[100vw] pointer-events-none z-0 -top-24 -bottom-28 overflow-hidden select-none" aria-hidden="true">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[960px] h-[560px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, rgba(16, 185, 129, 0.06) 0%, rgba(16, 185, 129, 0.018) 40%, rgba(16, 185, 129, 0) 70%)",
          }}
        />
        <div
          className="absolute top-2/3 left-1/3 w-[760px] h-[500px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse, rgba(14, 165, 233, 0.05) 0%, rgba(14, 165, 233, 0.015) 40%, rgba(14, 165, 233, 0) 70%)",
          }}
        />
        <div className="absolute inset-y-0 left-0 w-32 sm:w-72 bg-gradient-to-r from-(--color-bg) to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-32 sm:w-72 bg-gradient-to-l from-(--color-bg) to-transparent pointer-events-none z-10" />
      </div>

      {/* Header */}
      <FadeContent effect="fade" duration={0.6} trigger="mount">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs text-emerald-400 font-mono tracking-wider font-semibold">
              <Cpu className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              <span>{t("skills_section.label", "TOOLBOX & CAPABILITIES")}</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-normal text-white tracking-normal">
              {t("skills_section.heading", "Skills & Technologies")}
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-(--color-surface-raised) text-xs font-mono text-zinc-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>
              {t("skills_section.badge", "{{count}} Technologies · 4 Focus Areas", { count: totalSkillsCount })}
            </span>
          </div>
        </div>
      </FadeContent>

      {/* Infinite LogoLoop marquee bar - Frameless & Floating Directly on Background */}
      <FadeContent effect="fade" duration={0.7} trigger="mount" delay={0.15}>
        <div className="py-5 sm:py-6 relative">
          <LogoLoop
            logos={techLogos}
            speed={48}
            direction="left"
            logoHeight={52}
            gap={68}
            hoverSpeed={0}
            muted={0.45}
            fadeOut
            ariaLabel="Technologies marquee"
          />
        </div>
      </FadeContent>

      {/* Filter Selector Tabs */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button
          onClick={() => setActiveCategory("all")}
          className={`px-4 py-2 rounded-full text-xs font-mono font-medium transition-all cursor-pointer flex items-center gap-1.5 min-h-[36px] ${
            activeCategory === "all"
              ? "bg-(--color-fg) text-(--color-bg) shadow-xs"
              : "bg-(--color-surface-raised)/70 text-(--color-muted) hover:text-(--color-fg) hover:bg-(--color-surface-raised)"
          }`}
        >
          <Layers className="w-3.5 h-3.5" />
          <span>{t("skills_section.all_disciplines", "All Disciplines")}</span>
          <span className="opacity-60 text-[10px]">({totalSkillsCount})</span>
        </button>

        {domainPillars.map((pillar) => (
          <button
            key={pillar.id}
            onClick={() => setActiveCategory(pillar.id)}
            className={`px-4 py-2 rounded-full text-xs font-mono font-medium transition-all cursor-pointer flex items-center gap-1.5 min-h-[36px] ${
              activeCategory === pillar.id
                ? "bg-(--color-fg) text-(--color-bg) shadow-xs"
                : "bg-(--color-surface-raised)/70 text-(--color-muted) hover:text-(--color-fg) hover:bg-(--color-surface-raised)"
            }`}
          >
            {pillar.icon}
            <span>{t(pillar.key, pillar.title)}</span>
            <span className="opacity-60 text-[10px]">({pillar.skills.length})</span>
          </button>
        ))}
      </div>

      {/* 4 Architectural Capability Canvas Grid (Frameless, High Contrast, Editorial) */}
      <div
        className={`grid gap-8 ${
          activeCategory === "all" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
        }`}
      >
        {displayedPillars.map((pillar) => (
          <FadeContent
            key={pillar.id}
            effect="fade"
            duration={0.6}
            trigger="mount"
          >
            <div className="h-full rounded-3xl bg-(--color-surface)/85 lg:bg-(--color-surface)/40 hover:bg-(--color-surface-raised)/85 lg:hover:bg-(--color-surface-raised)/50 lg:backdrop-blur-md p-6 sm:p-10 space-y-6 sm:space-y-7 transition-colors shadow-xs flex flex-col justify-between">
              {/* Top Deck: Number + Icon + Domain Title */}
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-2xl bg-(--color-surface-raised)">
                      {pillar.icon}
                    </div>
                    <div>
                      <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 block font-semibold">
                        {t("skills_section.domain_label", "Domain")} {pillar.number}
                      </span>
                      <h3 className="font-display text-2xl sm:text-3xl font-normal text-white">
                        {t(pillar.key, pillar.title)}
                      </h3>
                    </div>
                  </div>

                  <span className="font-serif text-3xl sm:text-4xl font-normal text-white/30 select-none">
                    {pillar.number}
                  </span>
                </div>

                {/* Subheading & Editorial Narrative */}
                <div className="space-y-2">
                  <h4 className="text-sm sm:text-base font-semibold text-white">
                    {t(`skills_section.pillar${pillar.id}_headline`, pillar.headline)}
                  </h4>
                  <p className="text-sm text-zinc-300 leading-relaxed font-normal">
                    {t(`skills_section.pillar${pillar.id}_desc`, pillar.description)}
                  </p>
                </div>
              </div>

              {/* Bottom Deck: Skill Pills + Core Focus Area */}
              <div className="space-y-4 pt-2">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-(--color-muted) block">
                    {t("skills_section.tech_header", "Technologies & Frameworks")}
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {pillar.skills.map((skill) => (
                      <div
                        key={skill}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-(--color-surface-raised) text-xs font-mono text-(--color-fg) hover:bg-(--color-surface) transition-colors cursor-default"
                      >
                        <TechIcon name={skill} className="w-3.5 h-3.5 shrink-0" size={14} />
                        <span>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Focus Bar */}
                <div className="pt-4 mt-1 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-xs font-mono text-(--color-muted)">
                  <span className="inline-flex items-center gap-1.5 text-emerald-500 font-medium shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>{t("skills_section.focus_label", "Focus & Capability")}</span>
                  </span>
                  <span className="font-light text-left sm:text-right text-zinc-300">
                    {t(`skills_section.pillar${pillar.id}_focus`, pillar.focus)}
                  </span>
                </div>
              </div>
            </div>
          </FadeContent>
        ))}
      </div>
    </section>
  );
};
