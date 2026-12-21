import { useState, useEffect, useRef } from "react";
import { ArrowUp } from "lucide-react";

const RADIUS = 18;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export const BackToTop = () => {
  const [isVisible, setIsVisible] = useState(false);
  const circleRef = useRef<SVGCircleElement>(null);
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

      const shouldShow = currentScroll > 320;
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

  useEffect(() => {
    if (!isVisible || !circleRef.current) return;
    circleRef.current.style.strokeDashoffset = `${
      CIRCUMFERENCE - (progressRef.current / 100) * CIRCUMFERENCE
    }`;
  }, [isVisible]);

  const scrollToTop = () => {
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 sm:bottom-8 sm:right-8 z-40">
      <button
        type="button"
        onClick={scrollToTop}
        className="group relative flex items-center justify-center p-1.5 rounded-xl bg-(--color-surface) hover:bg-(--color-surface-raised) text-(--color-fg) border border-(--color-hairline-strong) transition-colors duration-150 min-h-[48px] min-w-[48px]"
        aria-label="Back to top"
        title="Back to top"
      >
        <div className="relative w-10 h-10 flex items-center justify-center">
          <svg
            className="w-full h-full -rotate-90"
            viewBox="0 0 44 44"
            aria-hidden="true"
          >
            <circle
              cx="22"
              cy="22"
              r={RADIUS}
              className="stroke-(--color-hairline-strong)"
              strokeWidth="1.75"
              fill="transparent"
            />
            <circle
              ref={circleRef}
              cx="22"
              cy="22"
              r={RADIUS}
              className="stroke-(--color-accent-emerald)"
              strokeWidth="1.75"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={CIRCUMFERENCE}
              strokeLinecap="round"
              fill="transparent"
            />
          </svg>

          <div className="absolute inset-0 flex items-center justify-center">
            <ArrowUp
              className="w-4 h-4 text-(--color-fg) transition-transform duration-150 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </div>
        </div>
      </button>
    </div>
  );
};

export default BackToTop;
