import { useState, useEffect, useCallback } from "react";

export interface SectionDef {
  id: string;
  label: string;
}

export const SECTIONS: SectionDef[] = [
  { id: "hero", label: "About" },
  { id: "work", label: "Projects" },
  { id: "journey", label: "Experience" },
  { id: "capabilities", label: "Skills" },
  { id: "foundations", label: "Education" },
  { id: "contact", label: "Contact" },
];

export const useSectionNavigation = () => {
  const [activeSection, setActiveSection] = useState("hero");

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

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior: ScrollBehavior = reduceMotion ? "auto" : "smooth";

    if (sectionId === "hero") {
      window.scrollTo({ top: 0, behavior });
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior });
    }
  }, []);

  return {
    activeSection,
    handleNavigateSection,
  };
};
