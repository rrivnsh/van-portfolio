import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import i18n from "i18next";
import App from "./App";
import { startI18n } from "./i18n";
import "./index.css";
import "./analytics";

// always start at the top after a refresh
history.scrollRestoration = "manual";

// the script in index.html already picked the language
const { lang } = document.documentElement;
startI18n(lang);
i18n.on("languageChanged", (lng) => {
  document.documentElement.lang = lng;
  try {
    localStorage.setItem("lang", lng);
  } catch {
    // storage can be blocked, the switch still works for this visit
  }
});

const root = document.querySelector(`[data-app="${lang}"]`)!;
document.querySelectorAll("[data-app]").forEach((el) => el !== root && el.remove());
root.id = "root";
root.removeAttribute("data-app");

const app = (
  <StrictMode>
    <App />
  </StrictMode>
);
// only the production build has a prerendered screen to continue from
if (root.hasChildNodes()) hydrateRoot(root, app);
else createRoot(root).render(app);
