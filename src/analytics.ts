const GA_ID = "G-3QRG03P2JD";

declare global {
  interface Window {
    dataLayer: unknown[];
  }
}

window.dataLayer = window.dataLayer || [];

const gtag: (...args: unknown[]) => void = function () {
  // google tag only reads the arguments object, not an array
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer.push(arguments);
};

let loaded = false;
const load = () => {
  if (loaded) return;
  loaded = true;
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.append(script);
  gtag("js", new Date());
  gtag("config", GA_ID, {
    cookie_flags: "SameSite=None;Secure",
    // visit counts only. ad signals would also need google's ad domains in the security policy
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
};

// waits for the first interaction so it never slows the first paint
["pointerdown", "keydown", "scroll"].forEach((event) =>
  window.addEventListener(event, load, { once: true, passive: true }),
);
