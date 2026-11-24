import { useState, useEffect, useRef, useCallback } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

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

  // Initialize Lenis smooth scroll & enforce top reset on reload
  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }

    // Clean hash on reload/initial render so page always opens cleanly at hero
    if (window.location.hash && window.location.hash !== "#hero") {
      window.history.replaceState(null, "", window.location.pathname);
    }
    window.scrollTo(0, 0);

    let lenisInstance: Lenis | null = null;
    let updateTickerFn: ((time: number) => void) | null = null;
    let idleTimer: ReturnType<typeof setTimeout>;

    const initTimer = setTimeout(() => {
      const lenis = new Lenis({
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
          setScrollDirection("up");
          idleTimer = setTimeout(() => {
            setScrollDirection("down");
          }, 1200);
        } else if (e.direction === 1 || e.velocity > 0.1) {
          setScrollDirection("down");
        }
      });

      updateTickerFn = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(updateTickerFn);
      gsap.ticker.lagSmoothing(500, 33);
    }, 60);

    const handleWheel = (e: WheelEvent) => {
      clearTimeout(idleTimer);
      if (e.deltaY < -2) {
        setScrollDirection("up");
        idleTimer = setTimeout(() => {
          setScrollDirection("down");
        }, 1200);
      } else if (e.deltaY > 2) {
        setScrollDirection("down");
      }
    };
    window.addEventListener("wheel", handleWheel, { passive: true });

    const handleBeforeUnload = () => {
      window.scrollTo(0, 0);
    };
    window.addEventListener("beforeunload", handleBeforeUnload);

    return () => {
      clearTimeout(initTimer);
      clearTimeout(idleTimer);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("beforeunload", handleBeforeUnload);
      if (updateTickerFn) {
        gsap.ticker.remove(updateTickerFn);
      }
      if (lenisInstance) {
        lenisInstance.destroy();
      }
      lenisRef.current = null;
      delete (window as unknown as { __lenis?: Lenis }).__lenis;
    };
  }, []);

  // Scroll spy via IntersectionObserver to track visible section
  useEffect(() => {
    const sectionElements = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sectionElements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        root: null,
        rootMargin: "-25% 0px -40% 0px",
        threshold: 0,
      }
    );

    sectionElements.forEach((el) => observer.observe(el));

    return () => {
      observer.disconnect();
    };
  }, []);

  const handleNavigateSection = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    window.history.replaceState(null, "", `#${sectionId}`);

    if (sectionId === "hero") {
      lenisRef.current?.scrollTo(0, { duration: 1.2 });
      return;
    }

    const target = document.getElementById(sectionId);
    if (target && lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -24, duration: 1.2 });
    } else if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const currentIndex = SECTIONS.findIndex((s) => s.id === activeSection);
  const prevSection = currentIndex > 0 ? SECTIONS[currentIndex - 1] : null;
  const nextSection =
    currentIndex < SECTIONS.length - 1 ? SECTIONS[currentIndex + 1] : null;

  const goToNextSection = useCallback(() => {
    if (nextSection) {
      handleNavigateSection(nextSection.id);
    }
  }, [nextSection, handleNavigateSection]);

  const goToPrevSection = useCallback(() => {
    if (prevSection) {
      handleNavigateSection(prevSection.id);
    }
  }, [prevSection, handleNavigateSection]);

  return {
    activeSection,
    scrollDirection,
    handleNavigateSection,
    goToNextSection,
    goToPrevSection,
    prevSection,
    nextSection,
    sections: SECTIONS,
    lenis: lenisRef.current,
  };
};
