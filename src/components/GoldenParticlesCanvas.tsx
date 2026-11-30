import { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
  twinkleSpeed: number;
}

/**
 * Subtle ambient champagne-gold dust motes for the royal navy atmosphere.
 * Automatically disables motion when prefers-reduced-motion is active
 * and pauses while the tab is hidden.
 */
export function GoldenParticlesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersReducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let particles: Particle[] = [];

    const createParticles = (w: number, h: number): Particle[] => {
      const count = Math.min(42, Math.max(18, Math.floor((w * h) / 36000)));
      const list: Particle[] = [];
      for (let i = 0; i < count; i += 1) {
        // Deterministic-feeling spread with gentle variety
        const seed = (i + 1) * 1.6180339;
        list.push({
          x: ((seed * 197.3) % 1) * w,
          y: ((seed * 353.7) % 1) * h,
          radius: 0.9 + ((seed * 13.7) % 1) * 1.8,
          vx: (((seed * 29.1) % 1) - 0.5) * 0.14,
          vy: -0.08 - ((seed * 41.3) % 1) * 0.22,
          alpha: 0.22 + ((seed * 17.9) % 1) * 0.45,
          phase: ((seed * 7.1) % 1) * Math.PI * 2,
          twinkleSpeed: 0.008 + ((seed * 5.3) % 1) * 0.012,
        });
      }
      return list;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = createParticles(width, height);
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(235, 203, 134, ${p.alpha.toFixed(3)})`;
        ctx.fill();
      }
    };

    let inViewport = true;
    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          inViewport = entries.some((entry) => entry.isIntersecting);
        },
        { threshold: 0.01 },
      );
      observer.observe(canvas);
    }

    const tick = () => {
      if (document.hidden || !inViewport) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += p.twinkleSpeed;

        if (p.y < -8) {
          p.y = height + 8;
        }
        if (p.x < -8) {
          p.x = width + 8;
        } else if (p.x > width + 8) {
          p.x = -8;
        }

        const shimmer = 0.55 + 0.45 * Math.sin(p.phase);
        const currentAlpha = p.alpha * shimmer;

        // Soft outer halo
        const grad = ctx.createRadialGradient(
          p.x,
          p.y,
          0,
          p.x,
          p.y,
          p.radius * 3.4,
        );
        grad.addColorStop(0, `rgba(248, 226, 174, ${currentAlpha.toFixed(3)})`);
        grad.addColorStop(
          0.5,
          `rgba(212, 175, 106, ${(currentAlpha * 0.4).toFixed(3)})`,
        );
        grad.addColorStop(1, 'rgba(212, 175, 106, 0)');

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 3.4, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(tick);
    };

    resize();
    if (prefersReducedMotion) {
      drawStatic();
    } else {
      rafId = window.requestAnimationFrame(tick);
    }

    window.addEventListener('resize', resize, { passive: true });
    return () => {
      window.removeEventListener('resize', resize);
      if (observer) observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      data-testid="golden-particles-canvas"
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
