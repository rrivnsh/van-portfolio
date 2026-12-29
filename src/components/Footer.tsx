import { useTranslation } from "react-i18next";
import portrait from "@/assets/images/portrait.webp";
import portraitSmall from "@/assets/images/portrait-640.webp";
import { SECTIONS } from "@/config/navigation";

const STOP_EVENTS = ["wheel", "touchstart", "keydown", "pointerdown"];

// scrolls back to the top slowly so the page animations play in reverse. any input stops it
const rewind = () => {
  const from = window.scrollY;
  const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 4800;
  const start = performance.now();
  let frame = 0;

  const stop = () => {
    cancelAnimationFrame(frame);
    STOP_EVENTS.forEach((e) => window.removeEventListener(e, stop));
  };
  const step = (now: number) => {
    const p = duration ? Math.min(1, Math.max(0, now - start) / duration) : 1;
    const eased = p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2;
    window.scrollTo({ top: from * (1 - eased), behavior: "instant" });
    if (p < 1) {
      frame = requestAnimationFrame(step);
      return;
    }
    stop();
    document.getElementById("main-content")?.focus({ preventScroll: true });
  };

  STOP_EVENTS.forEach((e) => window.addEventListener(e, stop, { passive: true }));
  frame = requestAnimationFrame(step);
};

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="site-footer sheet tone-cream">
      <div className="grid lg:grid-cols-[7fr_5fr] gap-10 px-(--gutter) pt-14 lg:pt-24">
        <div className="footer-text">
          <p className="title-md max-w-[16ch]">{t("footer.thanks")}</p>
          <button type="button" onClick={rewind} className="btn mt-8">
            {t("footer.rewind")}
          </button>
          <nav aria-label={t("footer.nav_label")} className="mt-10">
            <ul className="flex flex-wrap gap-x-6">
              {SECTIONS.map(({ id, key }) => (
                <li key={id}>
                  <a href={`#${id}`} className="link">
                    {t(`nav.${key}`)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <p className="mt-4 text-sm text-muted">
            © {new Date().getFullYear()} Muhamad Rivan Sahronie, Bandung
          </p>
        </div>
        <img
          src={portrait}
          srcSet={`${portraitSmall} 640w, ${portrait} 1024w`}
          sizes="26rem"
          alt={t("footer.portrait_alt")}
          width={1024}
          height={1056}
          loading="lazy"
          decoding="async"
          className="footer-portrait self-end justify-self-center w-full max-w-[26rem]"
        />
      </div>
    </footer>
  );
};
