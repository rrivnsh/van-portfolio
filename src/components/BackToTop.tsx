import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUp } from "lucide-react";

const RADIUS = 18;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const circleRef = useRef<SVGCircleElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const maxScrollRef = useRef(0);
  const progressRef = useRef(0);

  useEffect(() => {
    let rafId = 0;

    const updateMaxScroll = () => {
      maxScrollRef.current = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
    };

    const syncProgressDom = () => {
      rafId = 0;
      const totalHeight = maxScrollRef.current;
      const currentScroll = window.scrollY;
      const progress =
        totalHeight > 0
          ? Math.min(100, Math.max(0, (currentScroll / totalHeight) * 100))
          : 0;
      progressRef.current = progress;

      if (circleRef.current) {
        const offset = CIRCUMFERENCE - (progress / 100) * CIRCUMFERENCE;
        circleRef.current.style.strokeDashoffset = `${offset}`;
      }
      if (percentRef.current) {
        percentRef.current.textContent = `${Math.round(progress)}%`;
      }

      const shouldShow = currentScroll > 240;
      setIsVisible((prev) => (prev === shouldShow ? prev : shouldShow));
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(syncProgressDom);
      }
    };

    updateMaxScroll();
    syncProgressDom();

    const ro = new ResizeObserver(updateMaxScroll);
    ro.observe(document.documentElement);
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", updateMaxScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateMaxScroll);
    };
  }, []);

  // Sync ref styles immediately when the button mounts into view
  useEffect(() => {
    if (!isVisible) return;
    const progress = progressRef.current;
    if (circleRef.current) {
      circleRef.current.style.strokeDashoffset = `${
        CIRCUMFERENCE - (progress / 100) * CIRCUMFERENCE
      }`;
    }
    if (percentRef.current) {
      percentRef.current.textContent = `${Math.round(progress)}%`;
    }
  }, [isVisible]);

  const scrollToTop = () => {
    interface LenisInstance {
      scrollTo: (
        target: number | string | HTMLElement,
        options?: {
          duration?: number;
          easing?: (t: number) => number;
          immediate?: boolean;
        }
      ) => void;
    }
    const lenis = (window as unknown as { __lenis?: LenisInstance }).__lenis;
    if (lenis) {
      lenis.scrollTo(0, {
        duration: 1.6,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      });
    } else {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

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
            className="group relative flex items-center gap-2.5 p-2 rounded-full bg-neutral-900/95 lg:bg-neutral-900/90 dark:bg-black/95 lg:dark:bg-black/90 text-white lg:backdrop-blur-md shadow-[0_12px_36px_rgba(0,0,0,0.5),0_0_20px_rgba(255,255,255,0.05)] active:scale-95 transition-transform duration-200 cursor-pointer focus-visible:outline-none border border-white/[0.08]"
            aria-label="Back to top"
            title="Back to top"
          >
            {/* Circular Progress Ring */}
            <div className="relative w-10 h-10 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 44 44">
                <circle
                  cx="22"
                  cy="22"
                  r={RADIUS}
                  className="stroke-white/10"
                  strokeWidth="1.75"
                  fill="transparent"
                />
                <circle
                  ref={circleRef}
                  cx="22"
                  cy="22"
                  r={RADIUS}
                  className="stroke-white"
                  strokeWidth="1.75"
                  strokeDasharray={CIRCUMFERENCE}
                  strokeDashoffset={CIRCUMFERENCE}
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>

              <div className="absolute inset-0 flex items-center justify-center">
                <ArrowUp className="w-4 h-4 text-white transition-transform duration-300 group-hover:-translate-y-0.5" />
              </div>
            </div>

            {/* Desktop hover expansion label */}
            <div
              className={`hidden lg:flex overflow-hidden transition-[max-width,opacity] duration-300 ease-out items-center pr-2 ${
                isHovered ? "max-w-[84px] opacity-100" : "max-w-0 opacity-0"
              }`}
            >
              <span className="font-mono text-[10px] uppercase tracking-widest font-semibold whitespace-nowrap text-white/70 group-hover:text-white transition-colors">
                Top · <span ref={percentRef}>0%</span>
              </span>
            </div>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;
