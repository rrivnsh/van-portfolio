import { useState, useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, Menu, X, Sun, Moon } from "lucide-react";
import ppvan from "@/assets/images/ppvan.webp";
import { ActionButton } from "@/components/ActionButton";
import { contactData } from "@/config/contactData";
import { useTheme } from "@/context";

interface NavbarProps {
  activeSection: string;
  onNavigateSection: (sectionId: string) => void;
}

export const Navbar = ({ activeSection, onNavigateSection }: NavbarProps) => {
  const { t, i18n } = useTranslation();
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled((prev) => {
        if (!prev && y > 48) return true;
        if (prev && y < 16) return false;
        return prev;
      });
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.classList.add("modal-open");
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuToggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.classList.remove("modal-open");
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const navLinks = [
    { id: "hero", label: t("nav.overview", "About") },
    { id: "work", label: t("nav.work", "Projects") },
    { id: "journey", label: t("nav.journey", "Experience") },
    { id: "capabilities", label: t("nav.skills", "Skills") },
    { id: "foundations", label: t("nav.foundations", "Education") },
    { id: "contact", label: t("nav.contact", "Contact") },
  ];

  const mobileSocialItems = [
    { label: "GitHub", link: contactData.github },
    { label: "LinkedIn", link: contactData.linkedin },
    { label: "Instagram", link: contactData.instagram },
    { label: "Email", link: `mailto:${contactData.email}` },
  ];

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  const toggleLanguage = () => {
    const nextLang = i18n.language === "en" ? "id" : "en";
    i18n.changeLanguage(nextLang);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none flex justify-center">
        <nav
          aria-label="Primary navigation"
          className={`pointer-events-auto w-full flex items-center justify-between rounded-xl bg-(--color-nav-bg) py-2 px-3.5 sm:px-5 gap-3 transition-[max-width] duration-200 ${
            isScrolled ? "max-w-5xl border border-(--color-hairline)" : "max-w-7xl"
          }`}
        >
          {/* Brand */}
          <button
            type="button"
            onClick={() => handleNavClick("hero")}
            className="flex items-center gap-2.5 text-left shrink-0 min-h-[40px] px-1 rounded-lg hover:opacity-85 transition-opacity"
          >
            <img
              src={ppvan}
              alt="Muhamad Rivan Sahronie"
              width={32}
              height={32}
              loading="eager"
              decoding="async"
              className="w-8 h-8 rounded-lg object-cover shrink-0"
            />
            <span className="font-mono text-sm font-medium text-(--color-fg)">
              rrivnsh
            </span>
          </button>

          {/* Desktop links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNavClick(link.id)}
                  aria-current={isActive ? "location" : undefined}
                  className={`px-3 py-2 rounded-lg text-xs font-mono transition-colors duration-150 min-h-[36px] ${
                    isActive
                      ? "bg-(--color-primary-bg) text-(--color-primary-fg) font-semibold"
                      : "text-(--color-subtle) hover:text-(--color-fg) hover:bg-(--color-chip)"
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-(--color-chip) text-(--color-body) hover:text-(--color-fg) hover:bg-(--color-chip-hover) transition-colors min-h-[44px] min-w-[44px] lg:min-h-[36px] lg:min-w-[36px] flex items-center justify-center"
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              title={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleLanguage}
              className="px-3 py-2 text-xs font-mono font-medium rounded-lg bg-(--color-chip) text-(--color-body) hover:text-(--color-fg) hover:bg-(--color-chip-hover) transition-colors min-h-[44px] min-w-[44px] lg:min-h-[36px] lg:min-w-[40px] flex items-center justify-center"
              aria-label={`Switch language (current: ${i18n.language.toUpperCase()})`}
              title="Switch language"
            >
              {i18n.language.toUpperCase()}
            </button>

            <div className="hidden lg:block">
              <ActionButton
                variant="primary"
                size="sm"
                onClick={() => handleNavClick("contact")}
                className="font-mono"
              >
                <span>{t("hero.cta_contact", "Get in Touch")}</span>
              </ActionButton>
            </div>

            <button
              ref={menuToggleRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              className="lg:hidden inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-(--color-chip) hover:bg-(--color-chip-hover) text-(--color-fg) text-xs font-mono min-h-[44px] min-w-[44px] transition-colors"
            >
              {mobileOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{mobileOpen ? "Close" : "Menu"}</span>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside
            id="mobile-navigation-drawer"
            aria-label="Mobile navigation"
            className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-(--color-bg) border-l border-(--color-hairline) pt-24 pb-8 px-6 flex flex-col justify-between overflow-y-auto z-50"
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between text-xs font-mono text-(--color-subtle) pb-3 border-b border-(--color-hairline)">
                <span>Navigation</span>
                <span className="text-(--color-accent-emerald)">
                  {t("nav.available_short", "Open to work")}
                </span>
              </div>

              <ul className="space-y-1">
                {navLinks.map((link, idx) => {
                  const isActive = activeSection === link.id;
                  return (
                    <li key={link.id}>
                      <button
                        type="button"
                        onClick={() => handleNavClick(link.id)}
                        aria-current={isActive ? "location" : undefined}
                        className={`w-full flex items-center justify-between py-3 px-3 rounded-lg text-left transition-colors min-h-[48px] ${
                          isActive
                            ? "bg-(--color-chip) text-(--color-fg)"
                            : "text-(--color-muted) hover:bg-(--color-chip) hover:text-(--color-fg)"
                        }`}
                      >
                        <span className="font-display text-3xl font-normal leading-tight">
                          {link.label}
                        </span>
                        <span
                          className="font-mono text-xs text-(--color-accent-emerald) tabular-nums"
                          aria-hidden="true"
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="space-y-5 pt-6 border-t border-(--color-hairline)">
              <ActionButton
                variant="primary"
                onClick={() => handleNavClick("contact")}
                className="w-full"
              >
                <span>{t("hero.cta_contact", "Get in Touch")}</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </ActionButton>

              <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-(--color-subtle)">
                {mobileSocialItems.map((item) => (
                  <a
                    key={item.label}
                    href={item.link}
                    target={item.link.startsWith("mailto:") ? undefined : "_blank"}
                    rel={item.link.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                    className="py-1 hover:text-(--color-fg) transition-colors"
                  >
                    {item.label}
                  </a>
                ))}
              </div>

              <p className="text-xs font-mono text-(--color-subtle)">
                {t("hero.location", "Bandung, West Java")}
              </p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
};

export default Navbar;
