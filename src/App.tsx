import { useState, useCallback } from "react";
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
import { GlowCursor, Galaxy } from "@/components/bits";
import { useTheme } from "@/context";

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const { theme } = useTheme();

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
      {/* WebGL Glow Cursor Background Trail */}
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
          <ProjectsSection />
          <ExperienceSection />
          <SkillsSection />

          {/* Continuous Cosmic Galaxy Atmosphere: Education through Contact */}
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 w-screen pointer-events-none z-0 -top-32 -bottom-36 overflow-hidden select-none">
              <Galaxy
                density={1}
                glowIntensity={0.35}
                flareIntensity={1}
                starSpeed={0.4}
                mouseRepulsion={true}
                clickWarp={true}
                starColors={["#10b981", "#38bdf8", "#818cf8", "#c084fc"]}
                transparent={true}
                intro={false}
                opacity={0.8}
                direction={scrollDirection === "up" ? "backward" : "forward"}
              />
              {/* Soft edge masks */}
              <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-(--color-bg) to-transparent pointer-events-none" />
              <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-(--color-bg) to-transparent pointer-events-none" />
            </div>

            <div className="space-y-24 sm:space-y-36 lg:space-y-44 relative z-10">
              <EducationSection hideBackground />
              <ContactSection hideBackground />
            </div>
          </div>
        </main>

        <Footer />
      </div>

      {/* Luxurious Back To Top Pill */}
      <BackToTop />
    </div>
  );
}

export default App;
