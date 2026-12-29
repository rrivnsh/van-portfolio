import { lazy, Suspense, useSyncExternalStore, type FocusEvent } from "react";
import { OverviewSection } from "@/sections/OverviewSection";
import { Dock, Footer } from "@/components";
import { useSectionNavigation } from "@/hooks";

const ProjectsSection = lazy(() =>
  import("@/sections/ProjectsSection").then((m) => ({ default: m.ProjectsSection })),
);
const ExperienceSection = lazy(() =>
  import("@/sections/ExperienceSection").then((m) => ({ default: m.ExperienceSection })),
);
const SkillsSection = lazy(() =>
  import("@/sections/SkillsSection").then((m) => ({ default: m.SkillsSection })),
);
const EducationSection = lazy(() =>
  import("@/sections/EducationSection").then((m) => ({ default: m.EducationSection })),
);
const ContactSection = lazy(() =>
  import("@/sections/ContactSection").then((m) => ({ default: m.ContactSection })),
);

const SECTIONS = [
  ProjectsSection,
  ExperienceSection,
  SkillsSection,
  EducationSection,
  ContactSection,
];

// a covered sheet stays pinned, so the browser thinks a focused element in it is visible.
// keyboard focus scrolls to its real place instead
const revealSheet = ({ target }: FocusEvent) => {
  const slot = target.closest(".sheet-slot");
  if (!slot || !target.matches(":focus-visible")) return;
  if (getComputedStyle(slot.firstElementChild!).position !== "sticky") return;
  const { top, bottom } = slot.getBoundingClientRect();
  if (top > 1 || bottom < window.innerHeight * 1.9) slot.scrollIntoView({ behavior: "instant" });
};

const noUpdates = () => () => {};

function App() {
  // false only for the prerendered screen, which stops after the hero to keep the html small
  const started = useSyncExternalStore(
    noUpdates,
    () => true,
    () => false,
  );
  const activeSection = useSectionNavigation();

  return (
    <div className="page overflow-x-clip" onFocus={revealSheet}>
      <a
        href="#main-content"
        className="btn sr-only focus:not-sr-only focus:fixed focus:top-1 focus:left-4 focus:z-[100]"
      >
        Skip to main content
      </a>

      <main id="main-content" tabIndex={-1} className="outline-none">
        <OverviewSection />
        {started ? (
          SECTIONS.map((Section, i) => (
            <Suspense key={i} fallback={<div className="min-h-svh" />}>
              <Section />
            </Suspense>
          ))
        ) : (
          <div className="min-h-svh noscript:hidden" />
        )}
      </main>

      {started && <Footer />}
      <Dock activeSection={activeSection} />
    </div>
  );
}

export default App;
