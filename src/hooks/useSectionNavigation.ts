import { useEffect, useState } from "react";
import { SECTIONS } from "@/config/navigation";

const MOVE_EVENTS = ["wheel", "touchstart", "keydown", "pointerdown"];

export const useSectionNavigation = () => {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const observed = new Set<HTMLElement>();
    const inView = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) =>
          e.isIntersecting ? inView.add(e.target.id) : inView.delete(e.target.id),
        );
        // sheets overlap, so the active one is the topmost in the stack
        setActiveSection(SECTIONS.filter((s) => inView.has(s.id)).pop()?.id ?? "");
      },
      { rootMargin: "-25% 0px -65% 0px" },
    );

    const hash = window.location.hash.slice(1);
    let userMoved = false;
    const onUserMove = () => {
      userMoved = true;
    };
    MOVE_EVENTS.forEach((e) =>
      window.addEventListener(e, onUserMove, { once: true, passive: true }),
    );

    const syncSections = () => {
      SECTIONS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el && !observed.has(el)) {
          observed.add(el);
          observer.observe(el);
        }
      });
      // sections load lazily and push each other down, so a #link is re-aimed until all have mounted
      if (!userMoved && SECTIONS.some((s) => s.id === hash)) {
        document.getElementById(hash)?.scrollIntoView({ behavior: "instant" });
      }
      if (observed.size === SECTIONS.length) mutationObserver.disconnect();
    };

    const mutationObserver = new MutationObserver(syncSections);
    const main = document.querySelector("main");
    if (main) mutationObserver.observe(main, { childList: true, subtree: true });
    syncSections();

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
      MOVE_EVENTS.forEach((e) => window.removeEventListener(e, onUserMove));
    };
  }, []);

  return activeSection;
};
