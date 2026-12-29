import { useTranslation } from "react-i18next";

// drawn as svg because windows has no flag emoji
const FLAGS = {
  id: (
    <>
      <path fill="#fff" d="M0 0h60v40H0z" />
      <path fill="#ce1126" d="M0 0h60v20H0z" />
    </>
  ),
  en: (
    <>
      <path fill="#012169" d="M0 0h60v40H0z" />
      <path stroke="#fff" strokeWidth="8" d="m0 0 60 40M60 0 0 40" />
      <path stroke="#c8102e" strokeWidth="3" d="m0 0 60 40M60 0 0 40" />
      <path stroke="#fff" strokeWidth="13" d="M30 0v40M0 20h60" />
      <path stroke="#c8102e" strokeWidth="8" d="M30 0v40M0 20h60" />
    </>
  ),
};

export const LanguageSwitch = ({ className = "" }: { className?: string }) => {
  const { i18n } = useTranslation();
  const now = i18n.language === "en" ? "en" : "id";
  const other = now === "en" ? "id" : "en";
  const label = other === "id" ? "Ganti ke bahasa Indonesia" : "Switch to English";

  return (
    <button
      type="button"
      lang={other}
      aria-label={label}
      title={label}
      onClick={() => i18n.changeLanguage(other)}
      className={`inline-flex items-center gap-2 min-h-11 px-3 rounded-[14px] ${className}`}
    >
      {(["id", "en"] as const).map((lng) => (
        <svg
          key={lng}
          viewBox="0 0 60 40"
          aria-hidden="true"
          className="flag"
          data-active={lng === now}
        >
          {FLAGS[lng]}
        </svg>
      ))}
    </button>
  );
};
