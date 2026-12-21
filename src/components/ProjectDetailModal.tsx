import {
  ExternalLink,
  Github,
  X,
  Award,
  ArrowUpRight,
  Calendar,
  UserCheck,
  CheckCircle2,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import type { ProjectData } from "@/config/projectsData";
import { ActionButton } from "@/components/ActionButton";

interface ProjectDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  project: ProjectData | null;
}

export const ProjectDetailModal = ({
  isOpen,
  onClose,
  project,
}: ProjectDetailModalProps) => {
  const { t } = useTranslation();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    document.body.classList.add("modal-open");
    closeButtonRef.current?.focus();

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", handleEsc);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", handleEsc);
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [isOpen, project]);

  if (!isOpen || !project) return null;

  const contributionText = project.contribution ? t(project.contribution) : "";

  return createPortal(
    <div className="relative z-[9999]">
      <div
        className="fixed inset-0 bg-black/75 z-[9999]"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="fixed inset-0 z-[10000] flex items-center justify-center p-3 sm:p-5 md:p-8 overflow-hidden"
      >
        <div
          className="relative bg-(--color-bg) text-(--color-fg) w-full max-w-5xl rounded-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col border border-(--color-hairline-strong)"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Bar */}
          <div className="flex-shrink-0 flex items-center justify-between px-6 sm:px-8 py-3.5 border-b border-(--color-hairline) bg-(--color-bg)">
            <div className="flex items-center gap-2.5 text-xs font-mono text-(--color-subtle)">
              <span className="text-(--color-fg) font-medium">{project.category}</span>
              <span aria-hidden="true">/</span>
              <span className="tabular-nums">{project.year || "2024"}</span>
              {project.award && (
                <>
                  <span aria-hidden="true">/</span>
                  <span className="hidden sm:inline-flex items-center gap-1 text-(--color-accent-emerald) font-medium">
                    <Award className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{project.award}</span>
                  </span>
                </>
              )}
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              className="p-2 rounded-lg bg-(--color-chip) hover:bg-(--color-chip-hover) text-(--color-fg) transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
              aria-label={t("project_detail.close", "Close")}
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div
            ref={scrollContainerRef}
            className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-8 md:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Column */}
              <div className="lg:col-span-6 space-y-6">
                <div className="w-full rounded-xl overflow-hidden bg-(--color-surface) aspect-[16/10]">
                  <img
                    src={project.image}
                    alt={project.title}
                    width={project.imageWidth}
                    height={project.imageHeight}
                    className="w-full h-full object-cover"
                  />
                </div>

                {(project.link || project.repo) && (
                  <div className="space-y-2.5">
                    <span className="text-xs font-mono text-(--color-subtle) block">
                      {t("projects.details", "Project Links")}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {project.link && (
                        <ActionButton
                          as="a"
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="primary"
                          className="w-full justify-between"
                        >
                          <span className="flex items-center gap-2">
                            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{t("project_detail.live_button", "Visit Live Site")}</span>
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </ActionButton>
                      )}
                      {project.repo && (
                        <ActionButton
                          as="a"
                          href={project.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          variant="secondary"
                          className="w-full justify-between"
                        >
                          <span className="flex items-center gap-2">
                            <Github className="w-3.5 h-3.5 text-(--color-accent-emerald)" aria-hidden="true" />
                            <span>{t("project_detail.source_button", "View Repository")}</span>
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-(--color-subtle)" aria-hidden="true" />
                        </ActionButton>
                      )}
                    </div>
                  </div>
                )}

                {project.metrics && project.metrics.length > 0 && (
                  <div className="space-y-2.5 pt-1">
                    <span className="text-xs font-mono text-(--color-subtle) block">
                      {t("project_detail.metrics_title", "Project Summary")}
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-3 rounded-xl bg-(--color-surface) space-y-1"
                        >
                          <span className="text-xs font-mono text-(--color-subtle) block">
                            {m.label}
                          </span>
                          <span className="font-mono text-sm font-semibold text-(--color-fg) block">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column */}
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-2.5">
                  <p className="text-xs font-mono text-(--color-accent-emerald) font-medium">
                    {t("project_detail.modal_tag", "Project Overview & Scope")}
                  </p>
                  <h2
                    id="modal-title"
                    className="font-display text-3xl sm:text-4xl font-normal text-(--color-fg) leading-tight"
                  >
                    {project.title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono text-(--color-muted) pt-1 tabular-nums">
                    <span className="inline-flex items-center gap-1.5">
                      <UserCheck className="w-3.5 h-3.5 text-(--color-subtle)" aria-hidden="true" />
                      <span>{project.role}</span>
                    </span>
                    <span className="text-(--color-subtle)" aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-(--color-subtle)" aria-hidden="true" />
                      <span>{project.year}</span>
                    </span>
                    <span className="text-(--color-subtle)" aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1.5 text-(--color-accent-emerald)">
                      <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t(project.statusKey, "Web Project")}</span>
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-mono text-(--color-subtle) block">
                    {t("project_detail.overview", "Project Overview")}
                  </span>
                  <p className="text-sm sm:text-base leading-relaxed text-(--color-body)">
                    {t(project.fullDesc)}
                  </p>
                </div>

                {contributionText && (
                  <div className="space-y-2 pt-1">
                    <span className="text-xs font-mono text-(--color-subtle) block">
                      {t("project_detail.contribution", "Role & Contributions")}
                    </span>
                    <p className="text-sm sm:text-base leading-relaxed text-(--color-body)">
                      {contributionText}
                    </p>
                  </div>
                )}

                <div className="space-y-2.5 pt-1">
                  <span className="text-xs font-mono text-(--color-subtle) block">
                    {t("project_detail.technologies", "Technologies Used")}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono text-(--color-body) bg-(--color-chip) px-2.5 py-1 rounded-md"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-(--color-hairline) flex items-center justify-between text-xs font-mono text-(--color-subtle)">
              <span>
                Press{" "}
                <kbd className="px-1.5 py-0.5 rounded-md bg-(--color-surface) border border-(--color-hairline) text-(--color-fg) font-semibold">
                  ESC
                </kbd>{" "}
                to close
              </span>
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-(--color-chip) hover:bg-(--color-chip-hover) text-(--color-fg) transition-colors min-h-[40px]"
              >
                {t("project_detail.close", "Close")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ProjectDetailModal;
