import { lazy, Suspense } from "react";
import { OverviewSection } from "@/sections/OverviewSection";
import { Navbar, Footer, InteractiveBackground, BackToTop } from "@/components";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";

const ProjectsSection = lazy(() =>
  import("@/sections/ProjectsSection").then((m) => ({ default: m.ProjectsSection }))
);
const ExperienceSection = lazy(() =>
  import("@/sections/ExperienceSection").then((m) => ({ default: m.ExperienceSection }))
);
const SkillsSection = lazy(() =>
  import("@/sections/SkillsSection").then((m) => ({ default: m.SkillsSection }))
);
const EducationSection = lazy(() =>
  import("@/sections/EducationSection").then((m) => ({ default: m.EducationSection }))
);
const ContactSection = lazy(() =>
  import("@/sections/ContactSection").then((m) => ({ default: m.ContactSection }))
);

function App() {
  const { activeSection, handleNavigateSection } = useSectionNavigation();

  return (
    <div className="min-h-screen bg-(--color-bg) text-(--color-fg) flex flex-col relative selection:bg-(--color-fg) selection:text-(--color-bg) overflow-x-clip">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-lg focus:bg-(--color-primary-bg) focus:text-(--color-primary-fg) focus:font-mono focus:text-xs focus:font-semibold"
      >
        Skip to main content
      </a>

      <InteractiveBackground />

      <Navbar
        activeSection={activeSection}
        onNavigateSection={handleNavigateSection}
      />

      <div className="flex-1 flex flex-col justify-between relative z-10 w-full">
        <main
          id="main-content"
          className="w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-14 lg:px-16 pt-24 sm:pt-28 pb-16 sm:pb-24 space-y-24 sm:space-y-32 lg:space-y-36"
        >
          <OverviewSection onNavigateSection={handleNavigateSection} />
          <Suspense fallback={<div className="min-h-[400px]" />}>
            <ProjectsSection />
          </Suspense>
          <Suspense fallback={<div className="min-h-[300px]" />}>
            <ExperienceSection />
          </Suspense>
          <Suspense fallback={<div className="min-h-[300px]" />}>
            <SkillsSection />
          </Suspense>
          <Suspense fallback={<div className="min-h-[300px]" />}>
            <EducationSection />
          </Suspense>
          <Suspense fallback={<div className="min-h-[300px]" />}>
            <ContactSection />
          </Suspense>
        </main>

        <Footer />
      </div>

      <BackToTop />
    </div>
  );
}

export default App;
