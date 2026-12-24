import { useEffect, useRef } from "react";

type Flake = { x: number; y: number; r: number; vy: number; vx: number; phase: number; glow: boolean };

const COUNTS = [0, 60, 130, 240] as const;

/** Falling snow on one fixed canvas. Fewer flakes on phones; stops for reduced motion and hidden tabs. */
export function SnowCanvas({ intensity }: { intensity: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 768;
    const count = reduce ? 0 : Math.round((COUNTS[intensity] ?? 0) * (small ? 0.45 : 1));
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1 : 1.5);
    let w = 0;
    let h = 0;
    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const make = (anywhere: boolean): Flake => {
      const depth = Math.random();
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -10,
        r: 0.8 + depth * 2.6,
        vy: 0.35 + depth * 1.3,
        vx: -0.25 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        glow: Math.random() < 0.08,
      };
    };
    const flakes = Array.from({ length: count }, () => make(true));

    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(50, now - last) / 16.67;
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        if (!f) continue;
        f.phase += 0.012 * dt;
        f.y += f.vy * dt;
        f.x += (f.vx + Math.sin(f.phase) * 0.35) * dt;
        if (f.y > h + 10 || f.x < -20 || f.x > w + 20) flakes[i] = make(false);
        ctx.beginPath();
        if (f.glow) {
          ctx.fillStyle = "rgba(255, 228, 160, 0.22)";
          ctx.arc(f.x, f.y, f.r * 3, 0, Math.PI * 2);
          ctx.fill();
          ctx.beginPath();
        }
        ctx.fillStyle = f.glow ? "rgba(255, 240, 200, 0.95)" : `rgba(255, 255, 255, ${0.35 + f.r / 5})`;
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    const run = () => {
      cancelAnimationFrame(raf);
      if (count > 0 && !document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    run();
    if (count === 0) ctx.clearRect(0, 0, w, h);
    document.addEventListener("visibilitychange", run);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", run);
    };
  }, [intensity]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-30 h-full w-full" />;
}
