import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUp } from "lucide-react";

export const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;

      if (totalHeight > 0) {
        const progress = Math.min(100, Math.max(0, (currentScroll / totalHeight) * 100));
        setScrollProgress(progress);
      }

      setIsVisible(currentScroll > 240);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    interface LenisInstance {
      scrollTo: (target: number | string | HTMLElement, options?: { duration?: number; easing?: (t: number) => number; immediate?: boolean }) => void;
    }
    const lenis = (window as unknown as { __lenis?: LenisInstance }).__lenis;
    if (lenis) {
      lenis.scrollTo(0, {
        duration: 1.6,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  // SVG Circular progress math
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.85, y: 16 }}
          transition={{ type: "spring", stiffness: 360, damping: 25 }}
          className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40"
        >
          <button
            onClick={scrollToTop}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="group relative flex items-center gap-2.5 p-2 rounded-full bg-neutral-900/90 dark:bg-black/90 text-white backdrop-blur-2xl shadow-[0_12px_36px_rgba(0,0,0,0.5),0_0_20px_rgba(255,255,255,0.05)] hover:shadow-[0_16px_48px_rgba(0,0,0,0.7),0_0_28px_rgba(255,255,255,0.1)] active:scale-95 transition-all duration-300 cursor-pointer focus-visible:outline-none"
            aria-label="Back to top"
            title="Back to top"
          >
            {/* Circular Progress Ring */}
            <div className="relative w-10 h-10 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 44 44">
                {/* Track circle (subtle, seamless) */}
                <circle
                  cx="22"
                  cy="22"
                  r={radius}
                  className="stroke-white/10"
                  strokeWidth="1.75"
                  fill="transparent"
                />
                {/* Progress fill (crisp white glow) */}
                <circle
                  cx="22"
                  cy="22"
                  r={radius}
                  className="stroke-white transition-all duration-150 ease-out"
                  strokeWidth="1.75"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>

              {/* Arrow Up Icon with subtle hover float */}
              <div className="absolute inset-0 flex items-center justify-center">
                <ArrowUp className="w-4 h-4 text-white transition-transform duration-300 group-hover:-translate-y-0.5" />
              </div>
            </div>

            {/* Luxurious Expansion Label */}
            <div
              className={`overflow-hidden transition-all duration-300 ease-out flex items-center pr-2 ${
                isHovered ? "max-w-[84px] opacity-100" : "max-w-0 opacity-0"
              }`}
            >
              <span className="font-mono text-[10px] uppercase tracking-widest font-semibold whitespace-nowrap text-white/70 group-hover:text-white transition-colors">
                Top · {Math.round(scrollProgress)}%
              </span>
            </div>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;
