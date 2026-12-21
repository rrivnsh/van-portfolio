import { useTranslation } from "react-i18next";

export const Footer = () => {
  const { t } = useTranslation();

  const navLinks = [
    { id: "hero", label: t("nav.overview", "About") },
    { id: "work", label: t("nav.work", "Projects") },
    { id: "journey", label: t("nav.journey", "Experience") },
    { id: "capabilities", label: t("nav.skills", "Skills") },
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
    <footer className="w-full border-t border-(--color-hairline) py-10 px-6 sm:px-10 md:px-14 lg:px-16">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-xs font-mono text-(--color-subtle)">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-(--color-body)">
            © {new Date().getFullYear()} Muhamad Rivan Sahronie
          </span>
          <span aria-hidden="true">·</span>
          <span>{t("footer.rights", "All rights reserved.")}</span>
        </div>

        <nav
          className="flex flex-wrap items-center gap-x-5 gap-y-2"
          aria-label="Footer navigation"
        >
          {navLinks.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleNavClick(link.id)}
              className="py-1 text-(--color-subtle) hover:text-(--color-fg) transition-colors"
            >
              {link.label}
            </button>
          ))}
        </nav>
      </div>
    </footer>
  );
};
