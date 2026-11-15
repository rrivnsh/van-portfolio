import { useState } from "react";
import { skillsData } from "@/config";
import { useTranslation } from "react-i18next";
import {
  Code2,
  Server,
  Cloud,
  Wrench,
  Cpu,
  Sparkles,
  Layers,
  ArrowUpRight,
  CheckCircle2,
} from "lucide-react";
import { TechIcon } from "@/components";
import { LogoLoop, FadeContent, AnimatedContent, MagicRings } from "@/components/bits";
import {
  SiReact,
  SiVuedotjs,
  SiTypescript,
  SiJavascript,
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
    { node: <SiReact />, title: "React", hoverColor: "#61dafb" },
    { node: <SiVuedotjs />, title: "Vue.js", hoverColor: "#42b883" },
    { node: <SiTypescript />, title: "TypeScript", hoverColor: "#3178c6" },
    { node: <SiTailwindcss />, title: "Tailwind CSS", hoverColor: "#38bdf8" },
    { node: <SiLaravel />, title: "Laravel", hoverColor: "#ff2d20" },
    { node: <SiNodedotjs />, title: "Node.js", hoverColor: "#339933" },
    { node: <SiExpress />, title: "Express.js", hoverColor: "#93c5fd" },
    { node: <SiMysql />, title: "MySQL", hoverColor: "#4479a1" },
    { node: <SiPostgresql />, title: "PostgreSQL", hoverColor: "#336791" },
    { node: <SiDocker />, title: "Docker", hoverColor: "#2496ed" },
    { node: <SiGooglecloud />, title: "Google Cloud", hoverColor: "#4285f4" },
    { node: <SiGit />, title: "Git", hoverColor: "#f05032" },
    { node: <SiLinux />, title: "Linux", hoverColor: "#facc15" },
    { node: <SiFigma />, title: "Figma", hoverColor: "#f24e1e" },
  ];

  const domainPillars = [
    {
      id: 1,
      number: "01",
      key: "skills.build",
      title: "Frontend Engineering",
      headline: "Fluid Interfaces & Design Systems",
      description:
        "Building accessible, sub-second web applications with Vue, React, and TypeScript. Translating complex Figma designs into responsive component architectures.",
      focus: "State Management · Component Modularity · Design Tokens",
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
      headline: "Robust REST Services & Data Flow",
      description:
        "Designing high-throughput backend APIs with Node.js and Laravel. Implementing JWT authentication pipelines, request validation, and relational database schemas.",
      focus: "Auth Pipelines · Concurrency · API Contracts",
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
      headline: "Cloud Deployments & Virtual Environments",
      description:
        "Architecting containerized cloud workloads on Google Cloud Platform. Managing Virtual Machines, Google Compute Engine instances, and automated deployment pipelines.",
      focus: "Microservices · Cloud Storage · VM Provisioning",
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
      headline: "Systems Reliability & Workflow",
      description:
        "Diagnosing hardware and network systems, automating spreadsheets, and maintaining institutional IT infrastructure alongside collaborative Figma workflows.",
      focus: "Network LAN Config · Hardware Diagnostics · Automation",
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
    <section id="capabilities" className="w-full space-y-12 sm:space-y-16 scroll-mt-28 relative">
      {/* Full-width 100vw MagicRings Orbital Reactor Canvas - Spans Entire Skills Section Seamlessly */}
      <div className="absolute left-1/2 -translate-x-1/2 w-screen pointer-events-none z-0 -top-28 -bottom-28 h-[calc(100%+220px)] overflow-hidden select-none">
        <MagicRings
          color="#10b981"
          colorTwo="#38bdf8"
          ringCount={7}
          motion="pulse"
          speed={0.8}
          lineThickness={2.4}
          glow={1.1}
          baseRadius={0.32}
          radiusStep={0.11}
          expansion={0.1}
          taper={1.4}
          rotation={-15}
          spin={0.04}
          tilt={24}
          dispersion={0.2}
          grain={0.02}
          opacity={0.65}
          followMouse={true}
          mouseInfluence={0.16}
          hoverScale={1.14}
          clickBurst={true}
          theme="dark"
        />
        {/* Soft edge masks */}
        <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-(--color-bg) to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-(--color-bg) to-transparent" />
      </div>

      {/* Header */}
      <FadeContent effect="fade" duration={0.6} trigger="mount">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 text-xs text-emerald-400 font-mono tracking-wider font-semibold">
              <Cpu className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
              <span>{t("skills_section.label", "TOOLBOX & CAPABILITIES")}</span>
            </div>
            <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-normal text-white tracking-tight">
              {t("skills_section.heading", "Skills & Technologies")}
            </h2>
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-(--color-surface-raised) text-xs font-mono text-zinc-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>
              <strong className="text-white">{totalSkillsCount}</strong> Technologies · 4 Architectural Pillars
            </span>
          </div>
        </div>
      </FadeContent>

      {/* Infinite LogoLoop marquee bar - Frameless & Floating Directly on Background */}
      <FadeContent effect="fade" duration={0.7} trigger="mount" delay={0.15}>
        <div className="py-3 sm:py-4 relative">
          <LogoLoop
            logos={techLogos}
            speed={48}
            direction="left"
            logoHeight={42}
            gap={64}
            hoverSpeed={0}
            scaleOnHover={true}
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
          <span>All Disciplines</span>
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
          <AnimatedContent
            key={pillar.id}
            distance={40}
            direction="vertical"
            duration={0.8}
            ease="power3.out"
            threshold={0.15}
          >
            <div className="h-full rounded-3xl bg-(--color-surface)/40 hover:bg-(--color-surface-raised)/50 backdrop-blur-md p-8 sm:p-10 space-y-7 transition-all shadow-xs flex flex-col justify-between">
              {/* Top Deck: Number + Icon + Domain Title */}
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-2xl bg-(--color-surface-raised)">
                      {pillar.icon}
                    </div>
                    <div>
                      <span className="text-xs font-mono uppercase tracking-widest text-emerald-400 block font-semibold">
                        Discipline {pillar.number}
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
                    {pillar.headline}
                  </h4>
                  <p className="text-sm text-zinc-300 leading-relaxed font-normal">
                    {pillar.description}
                  </p>
                </div>
              </div>

              {/* Bottom Deck: Skill Pills + Core Focus Area */}
              <div className="space-y-4 pt-2">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-(--color-muted) block">
                    Technologies & Frameworks
                  </span>
                  <div className="flex flex-wrap gap-2">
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
                <div className="pt-3 flex items-center justify-between text-xs font-mono text-(--color-muted)">
                  <span className="inline-flex items-center gap-1.5 text-emerald-500 font-medium">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>Verified Competency</span>
                  </span>
                  <span className="truncate max-w-[240px] text-right font-light">
                    {pillar.focus}
                  </span>
                </div>
              </div>
            </div>
          </AnimatedContent>
        ))}
      </div>
    </section>
  );
};
