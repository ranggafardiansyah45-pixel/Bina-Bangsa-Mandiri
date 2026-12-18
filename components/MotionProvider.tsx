'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import Lenis from 'lenis';
import { motion, MotionConfig, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

type ScrollTarget = string | number;

interface MotionSystemContextValue {
  compactMotion: boolean;
  scrollTo: (target: ScrollTarget, offset?: number) => void;
}

const MotionSystemContext = createContext<MotionSystemContextValue>({
  compactMotion: false,
  scrollTo: () => {},
});

function subscribeMotionTier(onChange: () => void) {
  if (typeof window === 'undefined') return () => {};
  const mq = window.matchMedia('(pointer: coarse)');
  mq.addEventListener('change', onChange);
  return () => mq.removeEventListener('change', onChange);
}

function getCompactMotionSnapshot(): boolean {
  if (typeof window === 'undefined') return false;
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches;
  const lowCores =
    typeof navigator !== 'undefined' &&
    typeof navigator.hardwareConcurrency === 'number' &&
    navigator.hardwareConcurrency <= 4;
  const conn = (
    navigator as Navigator & { connection?: { saveData?: boolean } }
  ).connection;
  return coarsePointer || lowCores || Boolean(conn?.saveData);
}

function getCompactMotionServerSnapshot(): boolean {
  return false;
}

export function useCompactMotion(): boolean {
  return useContext(MotionSystemContext).compactMotion;
}

export function useSmoothScroll() {
  return useContext(MotionSystemContext).scrollTo;
}

function isInsideModal(node: HTMLElement | null): boolean {
  if (typeof document !== 'undefined' && document.body.style.overflow === 'hidden') {
    return true;
  }
  let current = node;
  while (
    current &&
    current !== document.body &&
    current !== document.documentElement
  ) {
    if (
      current.hasAttribute('data-lenis-prevent') ||
      current.getAttribute('role') === 'dialog'
    ) {
      return true;
    }
    current = current.parentElement;
  }
  return false;
}

export default function MotionProvider({ children }: { children: ReactNode }) {
  const compactMotion = useSyncExternalStore(
    subscribeMotionTier,
    getCompactMotionSnapshot,
    getCompactMotionServerSnapshot,
  );
  const lenisRef = useRef<Lenis | null>(null);
  const wakeRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    // Pada perangkat sentuh/mobile atau reduced-motion, gunakan scroll native agar optimal dan ringan
    if (!isFinePointer || prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.095,
      smoothWheel: true,
      syncTouch: false,
      wheelMultiplier: 0.95,
      autoRaf: false,
      prevent: (node) => isInsideModal(node),
    });

    lenisRef.current = lenis;

    let active = true;
    let rafId = 0;
    let idleFrames = 0;

    const tick = (time: number) => {
      if (!active) return;
      lenis.raf(time);
      if (lenis.isScrolling) {
        idleFrames = 0;
        rafId = window.requestAnimationFrame(tick);
      } else if (idleFrames < 6) {
        idleFrames += 1;
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const wake = () => {
      if (!active) return;
      idleFrames = 0;
      if (rafId === 0) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    wakeRef.current = wake;
    wake();

    window.addEventListener('wheel', wake, { passive: true });
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('keydown', wake, { passive: true });
    window.addEventListener('resize', wake, { passive: true });

    const reducedMq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleReducedChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        active = false;
        if (rafId !== 0) {
          window.cancelAnimationFrame(rafId);
          rafId = 0;
        }
        lenis.destroy();
        lenisRef.current = null;
        wakeRef.current = null;
      }
    };
    reducedMq.addEventListener('change', handleReducedChange);

    return () => {
      active = false;
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('wheel', wake);
      window.removeEventListener('scroll', wake);
      window.removeEventListener('keydown', wake);
      window.removeEventListener('resize', wake);
      reducedMq.removeEventListener('change', handleReducedChange);
      lenis.destroy();
      lenisRef.current = null;
      wakeRef.current = null;
    };
  }, []);

  const scrollTo = useCallback((target: ScrollTarget, offset = 0) => {
    if (typeof window === 'undefined') return;
    const lenis = lenisRef.current;

    if (typeof target === 'number') {
      if (lenis) {
        wakeRef.current?.();
        lenis.scrollTo(target, { duration: 1.05 });
        wakeRef.current?.();
      } else {
        window.scrollTo({ top: target, behavior: 'smooth' });
      }
      return;
    }

    const el = document.getElementById(target);
    if (!el) return;

    if (lenis) {
      wakeRef.current?.();
      lenis.scrollTo(el, { offset, duration: 1.05 });
      wakeRef.current?.();
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const contextValue = useMemo(
    () => ({ compactMotion, scrollTo }),
    [compactMotion, scrollTo],
  );

  return (
    <MotionSystemContext.Provider value={contextValue}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </MotionSystemContext.Provider>
  );
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  blur?: number;
  duration?: number;
  amount?: number | 'some' | 'all';
}

export function Reveal({
  children,
  className,
  delay = 0,
  y = 16,
  blur = 6,
  duration = 0.6,
  amount = 0.08,
}: RevealProps) {
  const reduced = useReducedMotion();
  const compact = useCompactMotion();
  const [animating, setAnimating] = useState(false);

  const effectiveBlur = reduced ? 0 : compact ? Math.min(blur, 3) : blur;
  const effectiveY = reduced ? 0 : compact ? Math.min(y, 10) : y;
  const effectiveDuration = reduced
    ? 0.2
    : compact
      ? Math.min(duration, 0.44)
      : duration;

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: effectiveY,
        filter: effectiveBlur > 0 ? `blur(${effectiveBlur}px)` : 'blur(0px)',
      }}
      whileInView={{
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transitionEnd: { filter: 'none' },
      }}
      viewport={{ once: true, amount }}
      transition={{
        duration: effectiveDuration,
        delay: reduced ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      onViewportEnter={() => setAnimating(true)}
      onAnimationComplete={() => setAnimating(false)}
      className={cn(
        animating &&
          !reduced &&
          (effectiveBlur > 0
            ? 'will-change-[transform,opacity,filter]'
            : 'will-change-[transform,opacity]'),
        className,
      )}
    >
      {children}
    </motion.div>
  );
}

interface PhotoRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  scale?: number;
  blur?: number;
  duration?: number;
  amount?: number | 'some' | 'all';
}

export function PhotoReveal({
  children,
  className,
  delay = 0,
  scale = 1.045,
  blur = 8,
  duration = 0.78,
  amount = 0.08,
}: PhotoRevealProps) {
  const reduced = useReducedMotion();
  const compact = useCompactMotion();
  const [animating, setAnimating] = useState(false);

  const effectiveBlur = reduced ? 0 : compact ? Math.min(blur, 4) : blur;
  const effectiveScale = reduced ? 1 : compact ? 1.025 : scale;
  const effectiveDuration = reduced
    ? 0.22
    : compact
      ? Math.min(duration, 0.52)
      : duration;

  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: effectiveScale,
        filter: effectiveBlur > 0 ? `blur(${effectiveBlur}px)` : 'blur(0px)',
      }}
      whileInView={{
        opacity: 1,
        scale: 1,
        filter: 'blur(0px)',
        transitionEnd: { filter: 'none' },
      }}
      viewport={{ once: true, amount }}
      transition={{
        duration: effectiveDuration,
        delay: reduced ? 0 : delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      onViewportEnter={() => setAnimating(true)}
      onAnimationComplete={() => setAnimating(false)}
      className={cn(
        animating &&
          !reduced &&
          (effectiveBlur > 0
            ? 'will-change-[transform,opacity,filter]'
            : 'will-change-[transform,opacity]'),
        className,
      )}
    >
      {children}
    </motion.div>
  );
}
