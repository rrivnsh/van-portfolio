import { useState, useEffect, lazy, Suspense } from "react";
import { useTranslation } from "react-i18next";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import ppvan from "@/assets/images/ppvan.webp";
import { StarBorder } from "@/components/bits";
import { contactData } from "@/config/contactData";
import { useIsDesktopViewport } from "@/hooks/useDeviceCapabilities";

const StaggeredMenu = lazy(() => import("@/components/bits/StaggeredMenu"));

interface NavbarProps {
  activeSection: string;
  onNavigateSection: (sectionId: string) => void;
}

export const Navbar = ({ activeSection, onNavigateSection }: NavbarProps) => {
  const { t, i18n } = useTranslation();
  const isDesktopViewport = useIsDesktopViewport();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    if (!isDesktopViewport) return;
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled((prev) => {
        if (!prev && y > 50) return true;
        if (prev && y < 20) return false;
        return prev;
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isDesktopViewport]);

  const navLinks = [
    { id: "hero", label: t("nav.overview", "About") },
    { id: "work", label: t("nav.work", "Work") },
    { id: "journey", label: t("nav.journey", "Experience") },
    { id: "capabilities", label: t("nav.skills", "Stack") },
    { id: "foundations", label: t("nav.foundations", "Education") },
    { id: "contact", label: t("nav.contact", "Contact") },
  ];

  const handleNavClick = (id: string) => {
    onNavigateSection(id);
  };

  const toggleLanguage = () => {
    const nextLang = i18n.language === "en" ? "id" : "en";
    i18n.changeLanguage(nextLang);
  };

  const mobileMenuItems = [
    {
      label: t("nav.overview", "About"),
      ariaLabel: "Go to About overview section",
      link: "#hero",
      onClick: () => handleNavClick("hero"),
    },
    {
      label: t("nav.work", "Work"),
      ariaLabel: "Go to Featured Projects section",
      link: "#work",
      onClick: () => handleNavClick("work"),
    },
    {
      label: t("nav.journey", "Experience"),
      ariaLabel: "Go to Professional Experience section",
      link: "#journey",
      onClick: () => handleNavClick("journey"),
    },
    {
      label: t("nav.skills", "Stack"),
      ariaLabel: "Go to Technical Stack & Capabilities section",
      link: "#capabilities",
      onClick: () => handleNavClick("capabilities"),
    },
    {
      label: t("nav.foundations", "Education"),
      ariaLabel: "Go to Academic Foundations section",
      link: "#foundations",
      onClick: () => handleNavClick("foundations"),
    },
    {
      label: t("nav.contact", "Contact"),
      ariaLabel: "Go to Contact & Collaboration section",
      link: "#contact",
      onClick: () => handleNavClick("contact"),
    },
  ];

  const mobileSocialItems = [
    { label: "GitHub", link: contactData.github },
    { label: "LinkedIn", link: contactData.linkedin },
    { label: "Instagram", link: contactData.instagram },
    { label: "Email", link: `mailto:${contactData.email}` },
  ];

  return (
    <>
      {/* 1. Desktop Dynamic Island Navbar (mounted ONLY on >= 1024px) */}
      {isDesktopViewport && (
      <header className="flex fixed top-0 left-0 right-0 z-50 pointer-events-none justify-center px-4 sm:px-6 pt-3 sm:pt-4">
        <motion.nav
          initial={false}
          animate={{
            maxWidth: isScrolled ? 1024 : 1240,
            y: isScrolled ? 4 : 0,
          }}
          transition={{
            type: "spring",
            stiffness: 240,
            damping: 28,
            mass: 0.6,
          }}
          className="pointer-events-auto w-full flex items-center justify-between rounded-full select-none py-2 pl-4 pr-5 sm:py-2.5 sm:pl-6 sm:pr-7 bg-neutral-950/90 backdrop-blur-md shadow-[0_20px_50px_-12px_rgba(0,0,0,0.7)] gap-2 sm:gap-4 border border-white/[0.08]"
        >
          {/* Brand mark */}
          <button
            onClick={() => handleNavClick("hero")}
            className="flex items-center gap-2.5 group cursor-pointer text-left focus-visible:outline-none shrink-0"
          >
            <div className="relative shrink-0">
              <img
                src={ppvan}
                alt="rrivnsh"
                width={32}
                height={32}
                loading="eager"
                decoding="async"
                className="w-7 h-7 sm:w-8 sm:h-8 rounded-full object-cover"
              />
              <span
                className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-neutral-950 animate-pulse"
                aria-hidden="true"
              />
            </div>
            <span className="font-mono text-sm sm:text-base font-semibold text-white group-hover:opacity-80 transition-opacity">
              rrivnsh
            </span>
          </button>

          {/* Desktop Navigation Links with Smooth Sliding Active Indicator */}
          <div
            className="flex items-center gap-0.5 p-1 rounded-full bg-white/[0.05]"
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`relative px-3 py-1.5 rounded-full text-xs font-mono tracking-wider transition-colors duration-200 cursor-pointer shrink-0 ${
                    isActive
                      ? "text-black font-semibold"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      className="absolute inset-0 rounded-full bg-white shadow-xs -z-10"
                      transition={{ type: "spring", stiffness: 350, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </button>
              );
            })}
          </div>

          {/* Controls & Quick CTA - Cleanly inside the pill */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Language toggle */}
            <button
              onClick={toggleLanguage}
              className="px-2.5 py-1 text-[11px] font-mono font-semibold rounded-full bg-white/[0.08] text-neutral-300 hover:text-white hover:bg-white/[0.14] transition-colors duration-200 cursor-pointer min-h-[32px] min-w-[32px] flex items-center justify-center shrink-0 border border-white/[0.06]"
              aria-label={`${i18n.language.toUpperCase()} - Switch language`}
              title="Toggle language"
            >
              {i18n.language.toUpperCase()}
            </button>

            {/* CTA Pill button with StarBorder */}
            <StarBorder
              as="button"
              onClick={() => handleNavClick("contact")}
              color="#10b981"
              trailColor="#34d399"
              radius={9999}
              duration={3.2}
              stars={1}
              glow={0.5}
              hover="brighten"
              clickPulse={true}
              backgroundColor="#ffffff"
              textColor="#000000"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono font-medium shadow-xs min-h-[32px] shrink-0 whitespace-nowrap active:scale-[0.98] transition-transform duration-200"
            >
              <span>{t("hero.cta_contact", "Let's Talk")}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            </StarBorder>
          </div>
        </motion.nav>
      </header>
      )}

      {/* 2. Mobile Staggered Menu (mounted & lazy-loaded ONLY on < 1024px) */}
      {!isDesktopViewport && (
      <div className="block">
        <Suspense fallback={null}>
        <StaggeredMenu
          isFixed={true}
          position="right"
          colors={['#141418', '#1c1c24', '#0d241c']}
          accentColor="#10b981"
          displayItemNumbering={true}
          displaySocials={true}
          items={mobileMenuItems}
          socialItems={mobileSocialItems}
          logoNode={
            <button
              onClick={() => handleNavClick("hero")}
              className="flex items-center gap-2.5 group cursor-pointer text-left focus-visible:outline-none shrink-0"
            >
              <div className="relative shrink-0">
                <img
                  src={ppvan}
                  alt="rrivnsh"
                  width={28}
                  height={28}
                  loading="eager"
                  decoding="async"
                  className="w-7 h-7 rounded-full object-cover"
                />
                <span
                  className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-emerald-500 ring-2 ring-neutral-950 animate-pulse"
                  aria-hidden="true"
                />
              </div>
              <span className="font-mono text-sm font-semibold text-white group-hover:opacity-80 transition-opacity">
                rrivnsh
              </span>
            </button>
          }
          headerContent={
            <button
              onClick={toggleLanguage}
              className="px-2.5 py-1 text-[11px] font-mono font-semibold rounded-full bg-white/[0.08] text-neutral-300 hover:text-white hover:bg-white/[0.14] transition-colors duration-200 cursor-pointer min-h-[30px] min-w-[30px] flex items-center justify-center shrink-0 border border-white/[0.06]"
              aria-label={`${i18n.language.toUpperCase()} - Switch language`}
              title="Toggle language"
            >
              {i18n.language.toUpperCase()}
            </button>
          }
          panelFooter={
            <div className="space-y-3 pt-2">
              <StarBorder
                as="button"
                onClick={() => handleNavClick("contact")}
                color="#10b981"
                trailColor="#34d399"
                radius={16}
                duration={3.5}
                stars={1}
                glow={0.6}
                hover="brighten"
                clickPulse={true}
                backgroundColor="#ffffff"
                textColor="#000000"
                className="w-full py-3.5 px-6 font-semibold text-sm flex items-center justify-center gap-2 shadow-xs cursor-pointer active:scale-[0.99] transition-transform duration-200"
              >
                <span>{t("hero.cta_contact", "Let's Talk")}</span>
                <ArrowUpRight className="w-4 h-4 text-black" />
              </StarBorder>

              <div className="flex items-center justify-between text-[11px] font-mono text-neutral-400 pt-1">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Bandung, Indonesia</span>
                </span>
                <span>Available Q2/Q3 '26</span>
              </div>
            </div>
          }
        />
        </Suspense>
      </div>
      )}
    </>
  );
};

export default Navbar;
