import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import translationEN from "./locales/en/translation.json";
import translationID from "./locales/id/translation.json";

export const startI18n = (lng: string) =>
  i18n.use(initReactI18next).init({
    lng,
    fallbackLng: "en",
    supportedLngs: ["en", "id"],
    resources: {
      en: { translation: translationEN },
      id: { translation: translationID },
    },
    interpolation: { escapeValue: false },
  });
