import { useState, useCallback, useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  OverviewSection,
  ProjectsSection,
  ExperienceSection,
  SkillsSection,
  EducationSection,
  ContactSection,
} from "@/sections";
import { Navbar, Footer, Loading, InteractiveBackground, BackToTop } from "@/components";
import { AnimatePresence } from "motion/react";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";
import { GlowCursor } from "@/components/bits";
import { useTheme } from "@/context";

function App() {
  const [isLoading, setIsLoading] = useState(true);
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
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 150);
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
          <ProjectsSection scrollDirection={scrollDirection} />
          <ExperienceSection />
          <SkillsSection />
          <EducationSection />
          <ContactSection />
        </main>

        <Footer />
      </div>

      {/* Luxurious Back To Top Pill */}
      <BackToTop />
    </div>
  );
}

export default App;
