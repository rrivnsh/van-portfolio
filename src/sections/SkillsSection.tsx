import { useState } from "react";
import { useTranslation } from "react-i18next";
import { TechIcon } from "@/components/TechIcons";

export const SkillsSection = () => {
  const { t } = useTranslation();
  const [activeCategory, setActiveCategory] = useState<number | "all">("all");

  const domainPillars = [
    {
      id: 1,
      number: "01",
      key: "skills.build",
      title: "Frontend",
      description:
        "Building responsive web interfaces with Vue.js, Nuxt.js, React.js, TypeScript, and Tailwind CSS, including Inertia.js integration and Pinia state management.",
      skills: [
        "Vue.js",
        "Nuxt.js",
        "React.js",
        "TypeScript",
        "JavaScript",
        "Inertia.js",
        "Pinia",
        "Tailwind CSS",
        "HTML",
        "CSS",
      ],
    },
    {
      id: 2,
      number: "02",
      key: "skills.data_apis",
      title: "Backend & Database",
      description:
        "Building and integrating REST APIs with Laravel, PHP, Node.js, and Express.js, along with JWT authentication and PostgreSQL or MySQL databases.",
      skills: [
        "Laravel",
        "PHP",
        "Node.js",
        "Express.js",
        "REST API",
        "JWT Authentication",
        "PostgreSQL",
        "MySQL",
      ],
    },
    {
      id: 3,
      number: "03",
      key: "skills.cloud_devops",
      title: "Cloud & Deployment",
      description:
        "Deploying web applications and APIs on Google Cloud Platform (Compute Engine, Cloud Storage), CloudPanel, Docker, and Linux servers.",
      skills: [
        "Google Cloud Platform",
        "Compute Engine",
        "Cloud Storage",
        "CloudPanel",
        "Docker",
        "Linux",
      ],
    },
    {
      id: 4,
      number: "04",
      key: "skills.tools_support",
      title: "Tools, QA & IT Support",
      description:
        "Working with Git, GitHub, GitLab, Figma, Chrome DevTools, and Lighthouse for web QA, plus Microsoft Excel, Windows/Linux setup, software installation, hardware troubleshooting, and documentation.",
      skills: [
        "Git",
        "GitHub",
        "GitLab",
        "Figma",
        "Chrome DevTools",
        "Lighthouse",
        "Microsoft Excel",
        "Windows/Linux",
        "Software Installation",
        "Hardware Troubleshooting",
        "Documentation",
      ],
    },
  ];

  const totalSkillsCount = domainPillars.reduce(
    (acc, p) => acc + p.skills.length,
    0
  );

  const displayedPillars =
    activeCategory === "all"
      ? domainPillars
      : domainPillars.filter((p) => p.id === activeCategory);

  return (
    <section
      id="capabilities"
      className="w-full space-y-10 scroll-mt-28 pt-12 border-t border-(--color-hairline)"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <h2 className="font-display text-4xl sm:text-6xl font-normal text-(--color-fg) leading-tight">
          {t("skills_section.heading", "Skills & Technologies")}
        </h2>

        <p className="max-w-md text-sm sm:text-base text-(--color-muted) leading-relaxed">
          {t(
            "skills_section.intro",
            "Technologies and tools used across web development, deployment, testing, and IT support."
          )}
        </p>
      </div>

      {/* Category Filter Buttons */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter skills by area"
      >
        <button
          type="button"
          onClick={() => setActiveCategory("all")}
          aria-pressed={activeCategory === "all"}
          className={`px-3.5 py-2 rounded-lg text-xs font-mono font-medium transition-colors flex items-center gap-1.5 min-h-[44px] ${
            activeCategory === "all"
              ? "bg-(--color-primary-bg) text-(--color-primary-fg)"
              : "bg-(--color-surface) text-(--color-body) hover:text-(--color-fg) hover:bg-(--color-surface-raised)"
          }`}
        >
          <span>{t("skills_section.all_disciplines", "All Areas")}</span>
          <span
            className={`tabular-nums ${
              activeCategory === "all"
                ? "text-(--color-primary-muted)"
                : "text-(--color-subtle)"
            }`}
          >
            ({totalSkillsCount})
          </span>
        </button>

        {domainPillars.map((pillar) => {
          const isActive = activeCategory === pillar.id;
          return (
            <button
              key={pillar.id}
              type="button"
              onClick={() => setActiveCategory(pillar.id)}
              aria-pressed={isActive}
              className={`px-3.5 py-2 rounded-lg text-xs font-mono font-medium transition-colors flex items-center gap-1.5 min-h-[44px] ${
                isActive
                  ? "bg-(--color-primary-bg) text-(--color-primary-fg)"
                  : "bg-(--color-surface) text-(--color-body) hover:text-(--color-fg) hover:bg-(--color-surface-raised)"
              }`}
            >
              <span>{t(pillar.key, pillar.title)}</span>
              <span
                className={`tabular-nums ${
                  isActive
                    ? "text-(--color-primary-muted)"
                    : "text-(--color-subtle)"
                }`}
              >
                ({pillar.skills.length})
              </span>
            </button>
          );
        })}
      </div>

      {/* 2x2 Capability Grid */}
      <div
        className={`grid gap-6 ${
          activeCategory === "all" ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"
        }`}
      >
        {displayedPillars.map((pillar) => (
          <article
            key={pillar.id}
            className="h-full rounded-2xl bg-(--color-surface) p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-3">
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-2xl sm:text-3xl font-normal text-(--color-fg)">
                  {t(pillar.key, pillar.title)}
                </h3>
                <span
                  className="font-mono text-xs text-(--color-subtle) tabular-nums select-none"
                  aria-hidden="true"
                >
                  {pillar.number}
                </span>
              </div>

              <p className="text-sm text-(--color-muted) leading-relaxed">
                {t(`skills_section.pillar${pillar.id}_desc`, pillar.description)}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {pillar.skills.map((skill) => (
                <div
                  key={skill}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-(--color-chip) text-xs font-mono text-(--color-fg)"
                >
                  <TechIcon
                    name={skill}
                    className="w-3.5 h-3.5 shrink-0"
                    size={14}
                  />
                  <span>{skill}</span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
