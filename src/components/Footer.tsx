import { useTranslation } from "react-i18next";
import {
  Clock,
  ArrowUpRight,
  Mail,
  FileDown,
} from "lucide-react";
import { useJakartaTime } from "@/hooks";
import { contactData, socialLinks } from "@/config";
import { StarBorder } from "@/components/bits";

import cvEn from "@/assets/cv/CV_M Rivan Sahronie.pdf";
import cvId from "@/assets/cv/CV_Muhamad Rivan Sahronie.pdf";

export const Footer = () => {
  const { t, i18n } = useTranslation();
  const jakartaTime = useJakartaTime();

  const cvUrl = i18n.language === "en" ? cvEn : cvId;
  const cvFileName =
    i18n.language === "en"
      ? "CV_M_Rivan_Sahronie.pdf"
      : "CV_Muhamad_Rivan_Sahronie.pdf";

  const navLinks = [
    { id: "hero", label: t("nav.overview", "About") },
    { id: "work", label: t("nav.work", "Projects") },
    { id: "journey", label: t("nav.journey", "Experience") },
    { id: "capabilities", label: t("nav.skills", "Skills & Tools") },
    { id: "foundations", label: t("nav.foundations", "Education") },
    { id: "contact", label: t("nav.contact", "Contact") },
  ];

  const handleNavClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="w-full bg-transparent pt-20 sm:pt-28 lg:pt-36 pb-12 sm:pb-16 px-6 sm:px-10 md:px-14 lg:px-16 transition-colors duration-200 relative overflow-hidden">
      {/* Seamless Full-Width Ambient Accent Atmosphere (Zero Cutoffs, Zero Canvas Clipping) */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden select-none" aria-hidden="true">
        <div
          className="absolute -top-36 -right-16 w-[680px] h-[520px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(59, 130, 246, 0.08) 0%, rgba(59, 130, 246, 0.02) 40%, rgba(59, 130, 246, 0) 70%)",
          }}
        />
        <div
          className="absolute -bottom-20 left-1/4 w-[580px] h-[440px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(16, 185, 129, 0.05) 0%, rgba(16, 185, 129, 0.015) 40%, rgba(16, 185, 129, 0) 70%)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto space-y-16 sm:space-y-24 relative z-10">
        {/* Main Grid: Grand Editorial Reach-out & Multi-Column Sitemap (ClearPath Style) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Giant Editorial Statement & Quick Reachout */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-emerald-400 font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>{t("footer.stay_in_touch", "Stay In Touch")}</span>
              </div>
              <h2 className="font-display text-4xl sm:text-6xl md:text-7xl font-normal tracking-normal text-white leading-[1.05] text-balance">
                {t("footer.heading", "Let's Build Something Great Together.")}
              </h2>
              <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed max-w-lg">
                {t("footer.subheading", "Based in Bandung, Indonesia. Open for full-time software engineering roles, web development projects, and technical discussions.")}
              </p>
            </div>

            {/* Quick Email Launcher Pill Bar */}
            <div className="space-y-3">
              <span className="text-[11px] font-mono uppercase tracking-wider text-(--color-muted) block">
                {t("footer.direct_contact", "Direct Contact")}
              </span>
              <a
                href={`mailto:${contactData.email}`}
                className="group flex items-center justify-between p-3.5 sm:p-4 rounded-2xl bg-(--color-surface-raised) hover:bg-(--color-surface) transition-all max-w-md shadow-xs border border-white/[0.04]"
              >
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 pr-2">
                  <Mail className="w-4 h-4 text-(--color-muted) group-hover:text-(--color-fg) transition-colors shrink-0" />
                  <span className="font-mono text-xs sm:text-sm text-(--color-fg) truncate">
                    {contactData.email}
                  </span>
                </div>
                <StarBorder
                  as="span"
                  color="#10b981"
                  trailColor="#38bdf8"
                  radius={9999}
                  duration={4}
                  stars={1}
                  glow={0.4}
                  hover="lap"
                  clickPulse={true}
                  backgroundColor="#ffffff"
                  textColor="#000000"
                  className="shrink-0 font-mono text-xs font-semibold px-3 py-1 shadow-xs"
                >
                  <span>{t("footer.reach_out", "Reach Out")}</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-current" />
                </StarBorder>
              </a>
            </div>
          </div>

          {/* Right Column: Structured Sitemap & Resources Directory */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[11px] font-mono uppercase tracking-widest text-(--color-muted) block">
              {t("footer.sitemap", "Sitemap & Directory")}
            </span>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-xs font-mono">
              {/* Navigation Column */}
              <div className="space-y-3.5">
                <span className="text-[10px] uppercase tracking-wider text-emerald-400 block font-semibold">
                  {t("footer.sections", "Sections")}
                </span>
                <nav className="flex flex-col space-y-2.5 text-(--color-muted)" aria-label="Footer Navigation">
                  {navLinks.map((link) => (
                    <button
                      key={link.id}
                      onClick={() => handleNavClick(link.id)}
                      className="text-left hover:text-(--color-fg) transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  ))}
                </nav>
              </div>

              {/* Social Profiles Column */}
              <div className="space-y-3.5">
                <span className="text-[10px] uppercase tracking-wider text-emerald-400 block font-semibold">
                  {t("footer.profiles", "Profiles")}
                </span>
                <div className="flex flex-col space-y-2.5">
                  {socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-(--color-muted) hover:text-(--color-fg) transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-60" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Resources & Metadata */}
              <div className="space-y-3.5 col-span-2 sm:col-span-1">
                <span className="text-[10px] uppercase tracking-wider text-emerald-400 block font-semibold">
                  {t("footer.resources", "Resources")}
                </span>
                <div className="flex flex-col space-y-2.5">
                  <a
                    href={cvUrl}
                    download={cvFileName}
                    className="inline-flex items-center gap-1.5 text-(--color-muted) hover:text-(--color-fg) transition-colors"
                  >
                    <span>{t("hero.cta_cv", "Download CV")}</span>
                    <FileDown className="w-3 h-3 opacity-60" />
                  </a>
                  <a
                    href="https://github.com/rrivnsh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-(--color-muted) hover:text-(--color-fg) transition-colors"
                  >
                    <span>{t("footer.github_repos", "GitHub Repos")}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-60" />
                  </a>
                  <span className="text-(--color-muted)/60 pt-2 block">
                    {t("footer.location_tz", "Bandung, Indonesia (WIB)")}
                  </span>
                  <span className="text-(--color-muted)/60 block">
                    {t("footer.capstone_badge", "Best Capstone '24")}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Credits & Copyright Row */}
        <div className="pt-8 border-t border-(--color-border)/20 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 text-xs font-mono text-(--color-muted) pb-14 sm:pb-0">
          <div className="flex items-center gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full bg-(--color-surface-raised) hover:bg-(--color-surface) text-(--color-fg) transition-colors"
                aria-label={link.label}
              >
                {link.icon}
              </a>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span>© {new Date().getFullYear()} Muhamad Rivan Sahronie.</span>
            <span className="opacity-40">·</span>
            <span>{t("footer.rights", "All rights reserved.")}</span>
          </div>

          <div className="flex items-center gap-2 text-(--color-fg)">
            <Clock className="w-3.5 h-3.5 text-(--color-muted)" />
            <span>{t("footer.local_time", "Local Time")}: {jakartaTime || "12:30"} WIB</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
