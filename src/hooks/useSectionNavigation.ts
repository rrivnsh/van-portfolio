import { useState, useEffect, useRef, useCallback } from "react";
import type Lenis from "lenis";
import { checkIsDesktopCapable } from "./useDeviceCapabilities";

export interface SectionDef {
  id: string;
  label: string;
}

export const SECTIONS: SectionDef[] = [
  { id: "hero", label: "Ringkasan" },
  { id: "work", label: "Proyek" },
  { id: "journey", label: "Pengalaman" },
  { id: "capabilities", label: "Keahlian" },
  { id: "foundations", label: "Pendidikan" },
  { id: "contact", label: "Kontak" },
];

export const useSectionNavigation = () => {
  const [activeSection, setActiveSection] = useState("hero");
  const [scrollDirection, setScrollDirection] = useState<"down" | "up">("down");
  const lenisRef = useRef<Lenis | null>(null);

  // Initialize Lenis smooth scroll ONLY on desktop (fine pointer >= 1024px);
  // mobile & tablet keep native compositor-thread touch scrolling with zero JS/GSAP boot cost.
  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }

    if (window.location.hash && window.location.hash !== "#hero") {
      window.history.replaceState(null, "", window.location.pathname);
    }
    window.scrollTo(0, 0);

    const handleBeforeUnload = () => {
      window.scrollTo(0, 0);
    };
    window.addEventListener("beforeunload", handleBeforeUnload);

    if (!checkIsDesktopCapable()) {
      return () => {
        window.removeEventListener("beforeunload", handleBeforeUnload);
      };
    }

    let cancelled = false;
    let lenisInstance: Lenis | null = null;
    let updateTickerFn: ((time: number) => void) | null = null;
    let gsapRef: typeof import("gsap").default | null = null;
    let idleTimer: ReturnType<typeof setTimeout>;
    const prevScrollBehavior = document.documentElement.style.scrollBehavior;

    const initTimer = setTimeout(async () => {
      try {
        const [{ default: LenisCtor }, { default: gsap }, { ScrollTrigger }] =
          await Promise.all([
            import("lenis"),
            import("gsap"),
            import("gsap/ScrollTrigger"),
          ]);

        if (cancelled) return;

        gsap.registerPlugin(ScrollTrigger);
        gsapRef = gsap;

        // Avoid native CSS smooth-scroll fighting Lenis interpolation
        document.documentElement.style.scrollBehavior = "auto";

        const lenis = new LenisCtor({
          duration: 1.2,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          touchMultiplier: 1.5,
          orientation: "vertical",
        });

        lenisInstance = lenis;
        lenisRef.current = lenis;
        (window as unknown as { __lenis?: Lenis }).__lenis = lenis;

        lenis.on("scroll", (e: { direction: number; velocity: number }) => {
          ScrollTrigger.update();
          clearTimeout(idleTimer);
          if (e.direction === -1 || e.velocity < -0.1) {
            setScrollDirection((prev) => (prev === "up" ? prev : "up"));
            idleTimer = setTimeout(() => {
              setScrollDirection((prev) => (prev === "down" ? prev : "down"));
            }, 1200);
          } else if (e.direction === 1 || e.velocity > 0.1) {
            setScrollDirection((prev) => (prev === "down" ? prev : "down"));
          }
        });

        updateTickerFn = (time: number) => {
          lenis.raf(time * 1000);
        };

        gsap.ticker.add(updateTickerFn);
        gsap.ticker.lagSmoothing(500, 33);
      } catch {
        // Fallback silently to native scrolling if dynamic import fails
      }
    }, 60);

    const handleWheel = (e: WheelEvent) => {
      clearTimeout(idleTimer);
      if (e.deltaY < -2) {
        setScrollDirection((prev) => (prev === "up" ? prev : "up"));
        idleTimer = setTimeout(() => {
          setScrollDirection((prev) => (prev === "down" ? prev : "down"));
        }, 1200);
      } else if (e.deltaY > 2) {
        setScrollDirection((prev) => (prev === "down" ? prev : "down"));
      }
    };
    window.addEventListener("wheel", handleWheel, { passive: true });

    return () => {
      cancelled = true;
      clearTimeout(initTimer);
      clearTimeout(idleTimer);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("beforeunload", handleBeforeUnload);
      document.documentElement.style.scrollBehavior = prevScrollBehavior;
      if (gsapRef && updateTickerFn) {
        gsapRef.ticker.remove(updateTickerFn);
      }
      if (lenisInstance) {
        lenisInstance.destroy();
      }
      lenisRef.current = null;
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  // Scroll spy via IntersectionObserver (re-observes when lazy sections mount)
  useEffect(() => {
    const observed = new Set<HTMLElement>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection((prev) =>
              prev === entry.target.id ? prev : entry.target.id
            );
          }
        });
      },
      {
        root: null,
        rootMargin: "-25% 0px -40% 0px",
        threshold: 0,
      }
    );

    const syncSections = () => {
      SECTIONS.forEach((s) => {
        const el = document.getElementById(s.id);
        if (el && !observed.has(el)) {
          observed.add(el);
          observer.observe(el);
        }
      });
    };

    syncSections();
    const mutationObserver = new MutationObserver(syncSections);
    const main = document.querySelector("main");
    if (main) {
      mutationObserver.observe(main, { childList: true, subtree: false });
    }

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  const handleNavigateSection = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    window.history.replaceState(null, "", `#${sectionId}`);

    if (sectionId === "hero") {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { duration: 1.2 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    const target = document.getElementById(sectionId);
    if (target && lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -24, duration: 1.2 });
    } else if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  return {
    activeSection,
    scrollDirection,
    handleNavigateSection,
  };
};
