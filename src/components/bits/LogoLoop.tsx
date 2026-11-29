'use client';

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';

export interface LogoItem {
  node: ReactNode;
  title?: string;
  hoverColor?: string;
}

export interface LogoLoopProps {
  logos?: LogoItem[];
  speed?: number;
  direction?: 'left' | 'right';
  logoHeight?: number;
  gap?: number;
  hoverSpeed?: number;
  muted?: number;
  fadeOut?: boolean;
  ariaLabel?: string;
  className?: string;
  style?: CSSProperties;
}

export default function LogoLoop({
  logos = [],
  speed = 60,
  direction = 'left',
  logoHeight = 32,
  gap = 40,
  hoverSpeed = 0,
  muted = 0.4,
  fadeOut = true,
  ariaLabel = 'Logo loop',
  className = '',
  style,
}: LogoLoopProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [durationSec, setDurationSec] = useState(24);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Pause CSS marquee when off-screen so compositor does zero work outside viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        setIsVisible(entries.some((entry) => entry.isIntersecting));
      },
      { rootMargin: '120px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Measure half-track width only on mount/resize (never inside rAF!)
  useEffect(() => {
    const group = groupRef.current;
    if (!group || logos.length === 0) return;

    const updateDuration = () => {
      const width = group.getBoundingClientRect().width;
      if (width > 0 && speed > 0) {
        setDurationSec(Math.max(4, width / speed));
      }
    };

    updateDuration();
    const ro = new ResizeObserver(updateDuration);
    ro.observe(group);
    return () => ro.disconnect();
  }, [logos.length, speed, gap, logoHeight]);

  const isPaused = reducedMotion || !isVisible || (hoveredIdx !== null && hoverSpeed === 0);

  const renderGroup = (copyIndex: number) => (
    <div
      ref={copyIndex === 0 ? groupRef : undefined}
      className="flex items-center shrink-0"
      style={{ gap, paddingRight: gap }}
      aria-hidden={copyIndex > 0 ? true : undefined}
    >
      {logos.map((logo, idx) => {
        const isHovered = hoveredIdx === idx;
        return (
          <div
            key={`${copyIndex}-${idx}`}
            role="img"
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            title={logo.title}
            aria-label={logo.title || 'Technology logo'}
            style={{
              height: logoHeight,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: logoHeight,
              flexShrink: 0,
              opacity: isHovered ? 1 : muted,
              color: isHovered && logo.hoverColor ? logo.hoverColor : 'currentColor',
              transition: 'opacity 0.25s, color 0.25s',
              cursor: 'default',
            }}
          >
            {logo.node}
          </div>
        );
      })}
    </div>
  );

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label={ariaLabel}
      className={`relative overflow-hidden ${className}`}
      style={{ height: logoHeight + 20, ...style }}
    >
      {fadeOut && (
        <>
          <div
            className="absolute left-0 top-0 bottom-0 z-10 pointer-events-none"
            style={{
              width: 60,
              background: 'linear-gradient(to right, var(--color-bg, #080808), transparent)',
            }}
          />
          <div
            className="absolute right-0 top-0 bottom-0 z-10 pointer-events-none"
            style={{
              width: 60,
              background: 'linear-gradient(to left, var(--color-bg, #080808), transparent)',
            }}
          />
        </>
      )}

      <div
        className="flex items-center w-max"
        style={{
          animationName: direction === 'left' ? 'logo-loop-left' : 'logo-loop-right',
          animationDuration: `${durationSec.toFixed(2)}s`,
          animationTimingFunction: 'linear',
          animationIterationCount: 'infinite',
          animationPlayState: isPaused ? 'paused' : 'running',
        }}
      >
        {renderGroup(0)}
        {renderGroup(1)}
      </div>
    </div>
  );
}
