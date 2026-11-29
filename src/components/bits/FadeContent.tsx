'use client';

import { useEffect, useRef, useState, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';

export type FadeContentEffect = 'fade' | 'focus' | 'develop' | 'dissolve' | 'mist' | 'pixel';
export type FadeContentStaggerFrom = 'start' | 'end' | 'center' | 'edges' | 'random';

export interface FadeContentProps extends HTMLAttributes<HTMLDivElement> {
  children?: ReactNode;
  container?: Element | string | null;
  effect?: FadeContentEffect;
  blur?: boolean | number;
  duration?: number;
  ease?: string;
  delay?: number;
  threshold?: number;
  initialOpacity?: number;
  stagger?: number;
  staggerFrom?: FadeContentStaggerFrom;
  trigger?: 'scroll' | 'mount';
  once?: boolean;
  exit?: boolean;
  scrub?: boolean | number;
  disappearAfter?: number;
  disappearDuration?: number;
  disappearEase?: string;
  onStart?: () => void;
  onComplete?: () => void;
  onDisappearanceComplete?: () => void;
  className?: string;
  style?: CSSProperties;
}

const toSeconds = (value: number) => (typeof value === 'number' && value > 10 ? value / 1000 : value);

// Pure compositor-thread opacity fade (eliminates GSAP + ScrollTrigger boot overhead and forced reflows)
export const FadeContent = ({
  children,
  duration = 0.6,
  delay = 0,
  threshold = 0.1,
  initialOpacity = 0,
  trigger = 'scroll',
  once = true,
  onStart,
  onComplete,
  className = '',
  style,
  // Accept legacy props without forwarding to DOM
  container: _container,
  effect: _effect,
  blur: _blur,
  ease: _ease,
  stagger: _stagger,
  staggerFrom: _staggerFrom,
  exit: _exit,
  scrub: _scrub,
  disappearAfter: _disappearAfter,
  disappearDuration: _disappearDuration,
  disappearEase: _disappearEase,
  onDisappearanceComplete: _onDisappearanceComplete,
  ...props
}: FadeContentProps) => {
  void _container;
  void _effect;
  void _blur;
  void _ease;
  void _stagger;
  void _staggerFrom;
  void _exit;
  void _scrub;
  void _disappearAfter;
  void _disappearDuration;
  void _disappearEase;
  void _onDisappearanceComplete;

  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
  });

  useEffect(() => {
    if (shown) return;

    if (trigger === 'mount') {
      const raf = requestAnimationFrame(() => {
        onStart?.();
        setShown(true);
      });
      return () => cancelAnimationFrame(raf);
    }

    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          onStart?.();
          setShown(true);
          if (once) io.disconnect();
        } else if (!once) {
          setShown(false);
        }
      },
      { threshold: Math.min(Math.max(threshold, 0), 1) }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [trigger, threshold, once, shown, onStart]);

  useEffect(() => {
    if (!shown || !onComplete) return;
    const totalMs = (Math.max(toSeconds(delay) || 0, 0) + Math.max(toSeconds(duration) || 0, 0)) * 1000;
    const timer = window.setTimeout(onComplete, totalMs);
    return () => window.clearTimeout(timer);
  }, [shown, delay, duration, onComplete]);

  const durSec = Math.max(toSeconds(duration) || 0, 0);
  const delaySec = Math.max(toSeconds(delay) || 0, 0);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: shown ? 1 : initialOpacity,
        transition: `opacity ${durSec}s cubic-bezier(0.22, 1, 0.36, 1) ${delaySec}s`,
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
};

export default FadeContent;
