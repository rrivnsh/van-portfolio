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
  scaleOnHover?: boolean;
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
  scaleOnHover = false,
  muted = 0.4,
  fadeOut = true,
  ariaLabel = 'Logo loop',
  className = '',
  style,
}: LogoLoopProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number>(0);
  const posRef = useRef(0);
  const speedRef = useRef(speed);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  // Double the logos for seamless loop
  const doubled = [...logos, ...logos];

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || logos.length === 0) return;

    let lastTime: number | null = null;

    const tick = (time: number) => {
      if (lastTime === null) lastTime = time;
      const dt = (time - lastTime) / 1000;
      lastTime = time;

      const dir = direction === 'left' ? 1 : -1;
      posRef.current += dir * speedRef.current * dt;

      // Calculate single set width
      const children = track.children;
      const halfCount = children.length / 2;
      let singleWidth = 0;
      for (let i = 0; i < halfCount; i++) {
        const child = children[i] as HTMLElement;
        singleWidth += child.offsetWidth + gap;
      }

      if (direction === 'left') {
        if (posRef.current >= singleWidth) posRef.current -= singleWidth;
      } else {
        if (posRef.current <= -singleWidth) posRef.current += singleWidth;
      }

      track.style.transform = `translateX(${-posRef.current}px)`;
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [logos.length, direction, gap]);

  // On hover: slow down or stop
  const handleEnter = (idx: number) => {
    setHoveredIdx(idx % logos.length);
    speedRef.current = hoverSpeed;
  };

  const handleLeave = () => {
    setHoveredIdx(null);
    speedRef.current = speed;
  };

  return (
    <div
      role="region"
      aria-label={ariaLabel}
      className={`relative overflow-hidden ${className}`}
      style={{ height: logoHeight + 16, ...style }}
    >
      {/* Fade edges */}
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
        ref={trackRef}
        className="flex items-center will-change-transform"
        style={{ gap, whiteSpace: 'nowrap', paddingLeft: 0 }}
      >
        {doubled.map((logo, i) => {
          const originalIdx = i % logos.length;
          const isHovered = hoveredIdx === originalIdx;

          return (
            <div
              key={i}
              onMouseEnter={() => handleEnter(i)}
              onMouseLeave={handleLeave}
              title={logo.title}
              aria-label={logo.title}
              style={{
                height: logoHeight,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: logoHeight,
                flexShrink: 0,
                opacity: isHovered ? 1 : muted,
                color: isHovered && logo.hoverColor ? logo.hoverColor : 'currentColor',
                transform: isHovered && scaleOnHover ? 'scale(1.2)' : 'scale(1)',
                transition: 'opacity 0.25s, color 0.25s, transform 0.25s',
                cursor: 'default',
              }}
            >
              {logo.node}
            </div>
          );
        })}
      </div>
    </div>
  );
}
