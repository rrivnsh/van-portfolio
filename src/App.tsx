import { useState, useCallback, useEffect, lazy, Suspense } from "react";
import { OverviewSection } from "@/sections/OverviewSection";
import { Navbar, Footer, Loading, InteractiveBackground, BackToTop } from "@/components";
import { AnimatePresence } from "motion/react";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";
import { useTheme } from "@/context";

const GlowCursor = lazy(() => import("@/components/bits/GlowCursor"));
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
  const [isLoading, setIsLoading] = useState(() => {
    if (typeof window === "undefined") return false;
    const isMobile =
      window.matchMedia("(max-width: 768px)").matches ||
      !window.matchMedia("(pointer: fine)").matches;
    if (isMobile) return false;
    const isBot =
      /bot|googlebot|crawler|spider|robot|crawling|Chrome-Lighthouse/i.test(
        navigator.userAgent
      );
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    return !isBot && !reduceMotion;
  });
  const [hasMouse, setHasMouse] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    // Only enable WebGL cursor trail on devices with fine pointer (desktop mouse)
    const media = window.matchMedia("(pointer: fine)");
    setHasMouse(media.matches);
    const handler = (e: MediaQueryListEvent) => setHasMouse(e.matches);
    media.addEventListener("change", handler);
    return () => media.removeEventListener("change", handler);
  }, []);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const {
    activeSection,
    scrollDirection,
    handleNavigateSection,
  } = useSectionNavigation();

  return (
    <div className="min-h-screen bg-(--color-bg) text-(--color-fg) flex flex-col relative selection:bg-(--color-fg) selection:text-(--color-bg) overflow-x-clip">
      {/* WebGL Glow Cursor Background Trail (Desktop only with fine pointer) */}
      {hasMouse && (
        <Suspense fallback={null}>
          <GlowCursor
            color={theme === "dark" ? "#a78bfa" : "#6366f1"}
            secondaryColor={theme === "dark" ? "#6366f1" : "#8b5cf6"}
            intensity={theme === "dark" ? 0.9 : 0.7}
            trailWidth={2.5}
            linger={1.2}
            glow={0.8}
            hotspot={0.6}
            followSpeed={0.65}
            clickBurst
            theme={theme === "dark" ? "dark" : "light"}
            quality="medium"
            className="fixed inset-0 pointer-events-none z-0"
          />
        </Suspense>
      )}

      {/* Initial Loading Screen */}
      <AnimatePresence>
        {isLoading && (
          <Loading onLoadingComplete={handleLoadingComplete} />
        )}
      </AnimatePresence>

      {/* Ethereal Curves & Ambient Lighting Background */}
      <InteractiveBackground />

      {/* Dynamic Island Floating Top Navbar */}
      <Navbar
        activeSection={activeSection}
        onNavigateSection={handleNavigateSection}
      />

      {/* Full Width Main Flow Container */}
      <div className="flex-1 flex flex-col justify-between relative z-10 w-full">
        <main className="w-full max-w-7xl mx-auto px-6 sm:px-10 md:px-14 lg:px-16 pt-24 sm:pt-28 pb-16 sm:pb-24 space-y-24 sm:space-y-36 lg:space-y-44">
          <OverviewSection onNavigateSection={handleNavigateSection} />
          <Suspense fallback={<div className="min-h-[400px]" />}>
            <ProjectsSection scrollDirection={scrollDirection} />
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

      {/* Luxurious Back To Top Pill */}
      <BackToTop />
    </div>
  );
}

export default App;
