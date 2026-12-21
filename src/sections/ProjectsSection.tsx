import { useState, lazy, Suspense } from "react";
import { useTranslation } from "react-i18next";
import { Github, ArrowUpRight } from "lucide-react";
import { projectsData, type ProjectData } from "@/config";
import { ActionButton } from "@/components/ActionButton";

const ProjectDetailModal = lazy(() =>
  import("@/components/ProjectDetailModal").then((m) => ({
    default: m.ProjectDetailModal,
  }))
);

export const ProjectsSection = () => {
  const { t } = useTranslation();
  const [activeModalProject, setActiveModalProject] =
    useState<ProjectData | null>(null);

  const featuredProjects = projectsData.slice(0, 3);
  const additionalProjects = projectsData.slice(3);

  return (
    <section
      id="work"
      className="w-full space-y-16 sm:space-y-20 scroll-mt-28 pt-12 border-t border-(--color-hairline)"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <h2 className="font-display text-4xl sm:text-6xl font-normal text-(--color-fg) leading-tight">
          {t("projects.heading", "Selected Projects")}
        </h2>

        <p className="max-w-md text-sm sm:text-base text-(--color-muted) leading-relaxed">
          {t(
            "projects.intro",
            "Web projects built across commerce, child growth monitoring, and training portals using React, Laravel, Node.js, and Google Cloud."
          )}
        </p>
      </div>

      {/* Featured Projects (01 - 03) */}
      <div className="space-y-20 sm:space-y-24">
        {featuredProjects.map((project, index) => {
          const reverseLayout = index % 2 === 1;
          const num = String(index + 1).padStart(2, "0");

          return (
            <article
              key={project.id}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
            >
              <div
                className={`lg:col-span-7 ${
                  reverseLayout ? "lg:order-2" : "lg:order-1"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveModalProject(project)}
                  aria-label={`${t("projects.details", "Project Details")}: ${project.title}`}
                  className="group block w-full text-left rounded-2xl overflow-hidden aspect-[16/10] bg-(--color-surface)"
                >
                  <img
                    src={project.image}
                    alt={`${project.title} preview`}
                    width={project.imageWidth}
                    height={project.imageHeight}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-opacity duration-200 group-hover:opacity-90"
                  />
                </button>
              </div>

              <div
                className={`lg:col-span-5 space-y-5 ${
                  reverseLayout ? "lg:order-1" : "lg:order-2"
                }`}
              >
                <div className="space-y-2">
                  <p className="text-xs font-mono text-(--color-accent-emerald) tabular-nums">
                    {num} · {project.award ? project.award : project.category}
                  </p>
                  <h3 className="font-display text-4xl sm:text-5xl font-normal text-(--color-fg) leading-tight">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono text-(--color-subtle) tabular-nums">
                    {project.role} · {project.year}
                  </p>
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-(--color-body)">
                  {t(project.desc)}
                </p>

                <p className="text-sm leading-relaxed text-(--color-muted)">
                  {t(project.contribution)}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-(--color-chip) text-(--color-body)"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                  {project.link && (
                    <ActionButton
                      as="a"
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      className="w-full sm:w-auto"
                    >
                      <span>{t("projects.explore", "Visit Live Site")}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </ActionButton>
                  )}
                  {project.repo && (
                    <ActionButton
                      as="a"
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="primary"
                      className="w-full sm:w-auto"
                    >
                      <Github className="w-4 h-4" aria-hidden="true" />
                      <span>{t("project_detail.source_button", "View Repository")}</span>
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </ActionButton>
                  )}
                  <ActionButton
                    variant="secondary"
                    onClick={() => setActiveModalProject(project)}
                    className="w-full sm:w-auto"
                  >
                    {t("projects.full_case_study", "Project Details")}
                  </ActionButton>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Additional Projects (04 - 05) */}
      <div className="space-y-8 pt-10 border-t border-(--color-hairline)">
        <h3 className="font-display text-3xl sm:text-4xl font-normal text-(--color-fg)">
          {t("projects.more_heading", "Earlier Web & Academic Projects")}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {additionalProjects.map((proj, idx) => (
            <article
              key={proj.id}
              className="rounded-2xl bg-(--color-surface) p-6 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <button
                  type="button"
                  onClick={() => setActiveModalProject(proj)}
                  aria-label={`${t("projects.details", "Project Details")}: ${proj.title}`}
                  className="block w-full aspect-[16/10] rounded-xl overflow-hidden bg-(--color-surface-raised)"
                >
                  <img
                    src={proj.image}
                    alt={`${proj.title} preview`}
                    width={proj.imageWidth}
                    height={proj.imageHeight}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover hover:opacity-90 transition-opacity"
                  />
                </button>

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-mono text-(--color-subtle) tabular-nums">
                    <span>
                      0{idx + 4} · {proj.category}
                    </span>
                    <span>{proj.year}</span>
                  </div>

                  <h4 className="font-display text-2xl sm:text-3xl font-normal text-(--color-fg)">
                    {proj.title}
                  </h4>

                  <p className="text-sm text-(--color-muted) leading-relaxed">
                    {t(proj.desc)}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {proj.tech.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-2.5 py-1 rounded-md bg-(--color-chip) text-(--color-body)"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-(--color-hairline)">
                <ActionButton
                  variant="secondary"
                  size="sm"
                  onClick={() => setActiveModalProject(proj)}
                >
                  {t("projects.details", "Project Details")}
                </ActionButton>
                {proj.link && (
                  <ActionButton
                    as="a"
                    href={proj.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="ghost"
                    size="sm"
                  >
                    <span>{t("projects.explore", "Visit Live Site")}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </ActionButton>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>

      {activeModalProject && (
        <Suspense fallback={null}>
          <ProjectDetailModal
            isOpen={true}
            project={activeModalProject}
            onClose={() => setActiveModalProject(null)}
          />
        </Suspense>
      )}
    </section>
  );
};

export default ProjectsSection;
