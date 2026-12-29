import { useState } from "react";
import { useTranslation } from "react-i18next";
import { evidenceFor, skillGroups } from "@/config";

export const SkillsSection = () => {
  const { t } = useTranslation();
  const [selected, setSelected] = useState("Laravel");
  const found = evidenceFor(selected);
  const images = found.flatMap((e) => e.image ?? []).slice(0, 3);

  const evidence = (
    <div aria-live="polite" className="panel-ink overflow-clip rounded-[28px] p-6 lg:p-8">
      {images.length > 0 && (
        <div className="evidence" key={selected}>
          {images.map((src) => (
            <img
              key={src}
              src={src}
              alt=""
              width={1280}
              height={800}
              loading="lazy"
              decoding="async"
            />
          ))}
        </div>
      )}
      <p className="title-sm">{t("skills_section.used_in", { name: selected })}</p>
      <ul className="mt-3 grid">
        {found.map((e) => (
          <li key={`${e.role}${e.place}`} className="border-t border-line">
            <a href={e.href} className="group flex flex-col justify-center min-h-11 py-2.5">
              <span className="group-hover:underline underline-offset-4">
                {e.role ? t(e.place) : e.place}
              </span>
              <span className="text-sm text-muted">
                {e.role ? t(e.role) : t("skills_section.project")}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <section id="capabilities" className="sheet tone-sand">
      <div className="sheet-body px-(--gutter) pt-20 lg:pt-32 pb-28 lg:pb-40">
        <h2 className="title-lg">{t("skills_section.heading")}</h2>
        <p className="mt-4 lg:text-lg text-muted max-w-[48ch]">{t("skills_section.intro")}</p>

        <div className="mt-12 lg:mt-20 grid lg:grid-cols-[8fr_5fr] gap-x-16 items-start">
          <div className="grid gap-12 lg:gap-16">
            {skillGroups.map((group) => {
              const proven = group.skills.filter((s) => evidenceFor(s).length > 0);
              const other = group.skills.filter((s) => !proven.includes(s));
              return (
                <div key={group.id}>
                  <h3 className="text-muted">{t(group.key)}</h3>
                  <ul className="mt-2 flex flex-wrap -mx-2.5 lg:-mx-3.5">
                    {proven.map((skill) => (
                      <li key={skill}>
                        <button
                          type="button"
                          aria-pressed={selected === skill}
                          onClick={() => setSelected(skill)}
                          className="skill-word"
                        >
                          {skill}
                        </button>
                      </li>
                    ))}
                  </ul>
                  {other.length > 0 && (
                    <p className="mt-3 text-muted">
                      {t("skills_section.also", { list: other.join(", ") })}
                    </p>
                  )}
                  {proven.includes(selected) && <div className="mt-6 lg:hidden">{evidence}</div>}
                </div>
              );
            })}
          </div>
          <div className="max-lg:hidden sticky top-16">{evidence}</div>
        </div>
      </div>
    </section>
  );
};
