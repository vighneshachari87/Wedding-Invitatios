import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  immediate?: boolean;
}

/**
 * Smooth compositor-only entrance and scroll-triggered reveal component.
 * Uses IntersectionObserver + CSS opacity/transform transitions and respects
 * prefers-reduced-motion without relying on external runtime hook contexts.
 */
export function Reveal({
  children,
  className = '',
  delayMs = 0,
  immediate = false,
}: RevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setVisible(true);
      setSettled(true);
      return;
    }

    if (immediate) {
      const raf = window.requestAnimationFrame(() => {
        setVisible(true);
      });
      return () => window.cancelAnimationFrame(raf);
    }

    const node = ref.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      setSettled(true);
      return;
    }

    const rect = node.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.98 && rect.bottom > 0) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.01, rootMargin: '0px 0px 40px 0px' },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate]);

  useEffect(() => {
    if (!visible || settled) return;
    const timer = window.setTimeout(() => {
      setSettled(true);
    }, 900 + delayMs);
    return () => window.clearTimeout(timer);
  }, [visible, settled, delayMs]);

  return (
    <div
      ref={ref}
      style={!settled && delayMs > 0 ? { transitionDelay: `${delayMs}ms` } : undefined}
      className={
        settled
          ? className
          : `transition-[opacity,transform] duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            } ${className}`
      }
    >
      {children}
    </div>
  );
}
