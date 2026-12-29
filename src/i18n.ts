import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

import translationEN from "./locales/en/translation.json";
import translationID from "./locales/id/translation.json";

const resources = {
  en: {
    translation: translationEN,
  },
  id: {
    translation: translationID,
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    supportedLngs: ["en", "id"],
    detection: {
      order: ["localStorage", "navigator"],
      // not the default key: old visitors have "en" stored there without having chosen it
      lookupLocalStorage: "lang",
      convertDetectedLanguage: (lng) => lng.slice(0, 2).toLowerCase(),
    },
    interpolation: {
      escapeValue: false,
    },
  });

const syncHtmlLang = (lng: string) => {
  document.documentElement.lang = lng;
};

syncHtmlLang(i18n.language || "en");
i18n.on("languageChanged", syncHtmlLang);
