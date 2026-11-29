import { useState, useEffect } from "react";

const BOT_REGEX = /bot|googlebot|crawler|spider|robot|crawling|Chrome-Lighthouse/i;

export function checkIsDesktopCapable(): boolean {
  if (typeof window === "undefined") return false;
  if (BOT_REGEX.test(navigator.userAgent)) return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  // Exclude phones and tablets (including landscape tablets with coarse touch or no hover)
  const wideEnough = window.matchMedia("(min-width: 1024px)").matches;
  const fineHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  return wideEnough && fineHover;
}

export function useIsDesktopCapable(): boolean {
  const [capable, setCapable] = useState<boolean>(() => checkIsDesktopCapable());

  useEffect(() => {
    const mqWidth = window.matchMedia("(min-width: 1024px)");
    const mqPointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => setCapable(checkIsDesktopCapable());
    update();

    mqWidth.addEventListener("change", update);
    mqPointer.addEventListener("change", update);
    mqMotion.addEventListener("change", update);
    return () => {
      mqWidth.removeEventListener("change", update);
      mqPointer.removeEventListener("change", update);
      mqMotion.removeEventListener("change", update);
    };
  }, []);

  return capable;
}

export function useIsDesktopViewport(): boolean {
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 1024px)").matches : true
  );

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isDesktop;
}
