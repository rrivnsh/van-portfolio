import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import avatar from "@/assets/images/ppvan.webp";
import { SECTIONS } from "@/config/navigation";
import { LanguageSwitch } from "./LanguageSwitch";

export const Dock = ({ activeSection }: { activeSection: string }) => {
  const { t } = useTranslation();
  const index = SECTIONS.findIndex((s) => s.id === activeSection);

  return (
    <header className="dock">
      <nav aria-label={t("nav.label")} className="dock-body">
        <a
          href="#hero"
          className="max-[359px]:hidden shrink-0 rounded-[14px]"
          aria-label={`Rivan Sahronie, ${t("nav.top")}`}
          title={t("nav.top")}
        >
          <img
            src={avatar}
            alt=""
            width={128}
            height={128}
            className="size-11 sm:size-12 rounded-[14px]"
          />
        </a>
        <ul
          className="dock-list"
          data-visible={index >= 0}
          style={index >= 0 ? ({ "--i": index } as CSSProperties) : undefined}
        >
          {SECTIONS.map(({ id, key }) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={id === activeSection ? "location" : undefined}>
                {t(`nav.${key}`)}
              </a>
            </li>
          ))}
        </ul>
        <LanguageSwitch className="max-sm:hidden hover:bg-white/10 transition-colors" />
      </nav>
    </header>
  );
};
