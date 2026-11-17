import {
  ExternalLink,
  Github,
  X,
  Award,
  Sparkles,
  ArrowUpRight,
  Calendar,
  UserCheck,
  CheckCircle2,
} from "lucide-react";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import type { ProjectData } from "@/config/projectsData";
import { StarBorder } from "@/components/bits";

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

  // Esc listener & body scroll lock
  useEffect(() => {
    if (isOpen) {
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
      };
    }
  }, [isOpen, onClose]);

  // Reset scroll to top on open
  useEffect(() => {
    if (isOpen && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [isOpen, project]);

  if (!isOpen || !project) return null;

  const contributionText = project.contribution ? t(project.contribution) : "";

  return createPortal(
    <div className="relative z-[9999]">
      {/* Dimmed Backdrop */}
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9999] transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Container */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="fixed inset-0 z-[10000] flex items-center justify-center p-3 sm:p-5 md:p-8 overflow-hidden"
      >
        <div
          className="relative bg-(--color-surface) text-(--color-fg) w-full max-w-5xl rounded-3xl shadow-2xl overflow-hidden my-auto animate-in zoom-in-95 duration-200 max-h-[92vh] flex flex-col border border-(--color-border)/30"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top Bar */}
          <div className="flex-shrink-0 flex items-center justify-between px-6 sm:px-8 py-3.5 border-b border-(--color-border)/20 bg-(--color-surface)">
            <div className="flex items-center gap-2.5 text-xs font-mono text-(--color-muted)">
              <span className="text-(--color-fg) font-semibold uppercase tracking-wider">
                {project.category}
              </span>
              <span className="opacity-40">/</span>
              <span>{project.year || "2024"}</span>
              {project.award && (
                <>
                  <span className="opacity-40">/</span>
                  <span className="hidden sm:inline-flex items-center gap-1 text-amber-500 font-medium">
                    <Award className="w-3.5 h-3.5" />
                    <span>{project.award}</span>
                  </span>
                </>
              )}
            </div>

            <button
              ref={closeButtonRef}
              onClick={onClose}
              className="p-2 rounded-full bg-(--color-surface-raised) hover:bg-(--color-surface) text-(--color-fg) transition-colors cursor-pointer focus-visible:outline-2 min-h-[36px] min-w-[36px] flex items-center justify-center"
              aria-label={t("project_detail.close", "Close")}
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Scrollable Content Body with Side-by-Side Studio Layout */}
          <div
            ref={scrollContainerRef}
            className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-8 md:p-10"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
              {/* Left Column: Visual Media & Direct Actions */}
              <div className="lg:col-span-6 space-y-6">
                {/* Visual Media Card */}
                <div className="w-full rounded-2xl overflow-hidden bg-(--color-surface-raised) border border-(--color-border)/20 shadow-xs aspect-[16/10]">
                  <img
                    src={project.image}
                    alt={project.title}
                    width={project.imageWidth}
                    height={project.imageHeight}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Direct Action Buttons */}
                <div className="space-y-2.5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-(--color-muted) block">
                    {t("projects.details", "Direct Exploration")}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {project.link && (
                      <StarBorder
                        as="a"
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        color="#38bdf8"
                        trailColor="#818cf8"
                        radius={16}
                        duration={3.5}
                        stars={1}
                        glow={0.5}
                        hover="brighten"
                        clickPulse={true}
                        backgroundColor="#ffffff"
                        textColor="#000000"
                        className="w-full flex items-center justify-between px-4 py-3 font-semibold text-xs shadow-xs active:scale-[0.99] transition-all duration-200"
                      >
                        <span className="flex items-center gap-2">
                          <ExternalLink className="w-3.5 h-3.5 text-black" />
                          <span>{t("project_detail.live_button", "Visit Live Product")}</span>
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-black" />
                      </StarBorder>
                    )}
                    {project.repo && (
                      <StarBorder
                        as="a"
                        href={project.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        color="#10b981"
                        trailColor="#059669"
                        radius={16}
                        duration={4}
                        stars={1}
                        glow={0.4}
                        hover="lap"
                        clickPulse={true}
                        backgroundColor="rgba(255, 255, 255, 0.05)"
                        borderColor="rgba(255, 255, 255, 0.1)"
                        textColor="#ffffff"
                        className="w-full flex items-center justify-between px-4 py-3 font-semibold text-xs backdrop-blur-md active:scale-[0.99] transition-all duration-200"
                      >
                        <span className="flex items-center gap-2">
                          <Github className="w-3.5 h-3.5 text-emerald-400" />
                          <span>{t("project_detail.source_button", "View Source")}</span>
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-neutral-400" />
                      </StarBorder>
                    )}
                  </div>
                </div>

                {/* Metrics Grid */}
                {project.metrics && project.metrics.length > 0 && (
                  <div className="space-y-2.5 pt-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-(--color-muted) block">
                      {t("project_detail.metrics_title", "Key Metrics & Impact")}
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                      {project.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="p-3 rounded-2xl bg-(--color-surface-raised)/80 border border-(--color-border)/20 space-y-1"
                        >
                          <span className="text-[10px] font-mono uppercase tracking-wider text-(--color-muted) block">
                            {m.label}
                          </span>
                          <span className="font-mono text-sm sm:text-base font-bold text-(--color-fg) block">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Title, Metadata, Deep Narrative & Stack */}
              <div className="lg:col-span-6 space-y-6">
                {/* Title & Metadata */}
                <div className="space-y-2.5">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-(--color-muted)">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>{t("project_detail.modal_tag", "Case Study & Technical Overview")}</span>
                  </div>
                  <h2
                    id="modal-title"
                    className="font-serif text-3xl sm:text-4xl font-normal tracking-normal text-(--color-fg) leading-tight"
                  >
                    {project.title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-(--color-muted) pt-1">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-(--color-surface-raised)">
                      <UserCheck className="w-3.5 h-3.5 text-(--color-fg)" />
                      <span>{t("project_detail.role_prefix", "Role")}: <strong className="text-(--color-fg)">{project.role}</strong></span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-(--color-surface-raised)">
                      <Calendar className="w-3.5 h-3.5 text-(--color-fg)" />
                      <span>{project.year}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 font-medium">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{t("project_detail.status_production", "Production")}</span>
                    </span>
                  </div>
                </div>

                {/* System Overview */}
                <div className="space-y-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-(--color-muted) block">
                    {t("project_detail.overview", "System Architecture & Overview")}
                  </span>
                  <p className="text-body text-sm sm:text-base leading-relaxed text-(--color-muted) font-light">
                    {t(project.fullDesc)}
                  </p>
                </div>

                {/* Key Engineering Contributions */}
                {contributionText && (
                  <div className="space-y-2 pt-1">
                    <span className="text-[11px] font-mono uppercase tracking-wider text-(--color-muted) block">
                      {t("project_detail.contribution", "Key Engineering Contributions")}
                    </span>
                    <p className="text-body text-sm sm:text-base leading-relaxed text-(--color-muted) font-light">
                      {contributionText}
                    </p>
                  </div>
                )}

                {/* Stack Tags */}
                <div className="space-y-2.5 pt-1">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-(--color-muted) block">
                    {t("project_detail.technologies", "Technologies & Frameworks")}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono text-(--color-fg) bg-(--color-surface-raised) border border-(--color-border)/20 px-3 py-1.5 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Bar inside Scroll View */}
            <div className="mt-8 pt-5 border-t border-(--color-border)/20 flex items-center justify-between text-xs font-mono text-(--color-muted)">
              <span>
                Press <kbd className="px-1.5 py-0.5 rounded-md bg-(--color-surface-raised) font-semibold">ESC</kbd> to return
              </span>
              <button
                onClick={onClose}
                className="px-4 py-1.5 rounded-full bg-(--color-surface-raised) hover:bg-(--color-surface) text-(--color-fg) transition-colors cursor-pointer"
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
