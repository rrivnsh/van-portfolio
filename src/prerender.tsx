import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App from "./App";
import { startI18n } from "./i18n";

export const render = (lang: string) => {
  startI18n(lang);
  const html = renderToString(
    <StrictMode>
      <App />
    </StrictMode>,
  );
  // react adds image preloads in front, index.html already has the one that matters
  return html.replace(/^(<link[^>]*>)+/, "");
};
