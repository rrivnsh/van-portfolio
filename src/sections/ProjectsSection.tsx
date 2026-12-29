import type { CSSProperties, ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { BrowserFrame, PhoneFrame } from "@/components";
import { projectsData, type ProjectData } from "@/config";
import { TrMoments } from "./TrMoments";

interface ProjectSheetProps {
  id?: string;
  title: string;
  colors: ProjectData["colors"];
  desc: string;
  meta?: string;
  detail?: string;
  link: { href: string; label: string };
  children: ReactNode;
}

const ProjectSheet = ({
  id,
  title,
  colors,
  desc,
  meta,
  detail,
  link,
  children,
}: ProjectSheetProps) => (
  <article className="sheet-slot" id={id} aria-label={title}>
    <div
      className="sheet project-sheet"
      style={{ "--sheet-bg": colors[0], "--sheet-fg": colors[1] } as CSSProperties}
    >
      <div className="sheet-body">
        <div className="project-text">
          <h3 className="title-lg">{title}</h3>
          <p className="mt-3 lg:mt-6 lg:text-xl leading-snug lg:leading-snug">{desc}</p>
          {detail && (
            <p className="mt-2 lg:mt-4 max-lg:text-sm text-muted max-w-[52ch]">{detail}</p>
          )}
          {meta && <p className="mt-2 lg:mt-4 text-sm text-muted">{meta}</p>}
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="btn mt-4 lg:mt-8"
          >
            {link.label}
          </a>
        </div>
        <div className="project-visual">{children}</div>
      </div>
    </div>
  </article>
);

export const ProjectsSection = () => {
  const { t } = useTranslation();

  return (
    <section id="work" aria-labelledby="work-title">
      <h2 id="work-title" className="sr-only">
        {t("nav.work")}
      </h2>
      <ProjectSheet
        id="tr-moments"
        title="TR Moments"
        colors={["#4c0b24", "#fff3e1"]}
        desc={t("tr.desc")}
        link={{ href: "https://tr-moments.my.id", label: t("tr.visit") }}
      >
        <TrMoments alt={t("tr.alt")} />
      </ProjectSheet>
      {projectsData.map((p) => (
        <ProjectSheet
          key={p.id}
          title={p.title}
          colors={p.colors}
          desc={t(p.desc)}
          detail={t(p.contribution)}
          meta={`${p.role}, ${p.year.replace("Present", t("projects.present"))}${p.award ? `. ${p.award}` : ""}`}
          link={
            p.link
              ? { href: p.link, label: t("projects.visit", { name: new URL(p.link).host }) }
              : { href: p.repo!, label: t("projects.source") }
          }
        >
          <BrowserFrame
            src={p.image}
            alt={t("projects.image_alt", { name: p.title })}
            label={p.link ? new URL(p.link).host : p.title}
            width={p.imageWidth}
            height={p.imageHeight}
          />
          {p.phone && <PhoneFrame src={p.phone} alt={t("projects.phone_alt", { name: p.title })} />}
        </ProjectSheet>
      ))}
    </section>
  );
};
