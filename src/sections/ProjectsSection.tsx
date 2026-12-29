import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { BrowserFrame, PhoneFrame } from "@/components";
import { projectsData, type ProjectData } from "@/config";
import { TrMoments } from "./TrMoments";

const ProjectVisual = ({
  project: { id, title, image, phone, link },
}: {
  project: ProjectData;
}) => {
  const { t } = useTranslation();
  if (id === "tr-moments") return <TrMoments alt={t("data.tr_moments_alt")} />;

  return (
    <>
      <BrowserFrame
        image={image}
        alt={t("projects.image_alt", { name: title })}
        label={link ? new URL(link).host : title}
      />
      {phone && <PhoneFrame image={phone} alt={t("projects.phone_alt", { name: title })} />}
    </>
  );
};

const ProjectSheet = ({ project }: { project: ProjectData }) => {
  const { t } = useTranslation();
  const { id, title, colors, desc, contribution, role, year, award, link, repo } = project;
  const period = year?.replace("Present", t("projects.present"));

  return (
    <article className="sheet-slot" id={id} aria-label={title}>
      <div
        className="sheet project-sheet"
        style={{ "--sheet-bg": colors[0], "--sheet-fg": colors[1] } as CSSProperties}
      >
        <div className="sheet-body">
          <div className="project-text">
            <h3 className="title-lg">{title}</h3>
            <p className="mt-3 lg:mt-6 lg:text-xl leading-snug lg:leading-snug">{t(desc)}</p>
            {contribution && (
              <p className="mt-2 lg:mt-4 max-lg:text-sm text-muted max-w-[52ch]">
                {t(contribution)}
              </p>
            )}
            {role && (
              <p className="mt-2 lg:mt-4 text-sm text-muted">
                {[`${role}, ${period}`, award].filter(Boolean).join(". ")}
              </p>
            )}
            <a
              href={link ?? repo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn mt-4 lg:mt-8"
            >
              {link ? t("projects.visit", { name: new URL(link).host }) : t("projects.source")}
            </a>
          </div>
          <div className="project-visual">
            <ProjectVisual project={project} />
          </div>
        </div>
      </div>
    </article>
  );
};

export const ProjectsSection = () => {
  const { t } = useTranslation();

  return (
    <section id="work" aria-labelledby="work-title">
      <h2 id="work-title" className="sr-only">
        {t("nav.work")}
      </h2>
      {projectsData.map((project) => (
        <ProjectSheet key={project.id} project={project} />
      ))}
    </section>
  );
};
