import { useTranslation } from "react-i18next";
import portrait from "@/assets/images/portrait.webp";
import portraitSmall from "@/assets/images/portrait-640.webp";
import { LanguageSwitch } from "@/components";
import { useCv } from "@/hooks";

export const OverviewSection = () => {
  const { t } = useTranslation();
  const cv = useCv();

  return (
    <section id="hero" className="sheet-slot">
      <div className="sheet tone-cream hero-sheet">
        <LanguageSwitch className="sm:hidden absolute top-2 right-2 z-10" />
        <div className="hero-text">
          <h1 className="title-xl lg:max-w-[6.5em]">{t("hero.headline")}</h1>
          <p className="title-md mt-3 lg:mt-5 max-w-[20ch] text-balance">{t("hero.lead")}</p>
          <p className="mt-4 lg:mt-6 max-w-[48ch] text-muted">{t("hero.statement")}</p>
          <div className="mt-6 lg:mt-9 flex flex-wrap gap-3">
            <a href="#work" className="btn">
              {t("hero.cta_work")}
            </a>
            <a {...cv} className="btn btn-secondary">
              {t("hero.cta_cv")}
            </a>
          </div>
        </div>
        <img
          src={portrait}
          srcSet={`${portraitSmall} 640w, ${portrait} 1024w`}
          sizes="(min-width: 64rem) 56vw, 60vw"
          alt={t("footer.portrait_alt")}
          width={1024}
          height={1056}
          fetchPriority="high"
          className="hero-portrait"
        />
      </div>
    </section>
  );
};
