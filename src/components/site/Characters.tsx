import { useEffect, useRef, useState } from "react";
import { Gift } from "lucide-react";
import girl from "@/assets/santa-girl.webp.asset.json";
import girlBlink from "@/assets/santa-girl-blink.webp.asset.json";
import chibi from "@/assets/chibi-girl.webp.asset.json";
import chibiBlink from "@/assets/chibi-girl-blink.webp.asset.json";
import { cn } from "@/lib/utils";

/** Closes the eyes for a moment every few seconds, sometimes twice in a row. */
function useBlink(enabled: boolean) {
  const [closed, setClosed] = useState(false);
  useEffect(() => {
    if (!enabled) {
      setClosed(false);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: number[] = [];
    const later = (fn: () => void, ms: number) => timers.push(window.setTimeout(fn, ms));
    const blink = (again: boolean) => {
      setClosed(true);
      later(() => {
        setClosed(false);
        if (again) later(() => blink(false), 180);
        else later(() => blink(Math.random() < 0.25), 2400 + Math.random() * 3200);
      }, 150);
    };
    later(() => blink(false), 1500);
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [enabled]);
  return closed;
}

// Where the closed-eyes patch sits on each character, in percent of the picture.
const GIRL_EYES = { left: "45.399%", top: "15.625%", width: "29.948%", height: "16.389%" };
const CHIBI_EYES = { left: "34.082%", top: "18.945%", width: "27.734%", height: "19.141%" };

export function SantaGirl({ animated, className }: { animated: boolean; className?: string }) {
  const closed = useBlink(animated);
  return (
    <div className={cn("pointer-events-none select-none", className)}>
      <div className={cn("relative h-full w-full", animated && "animate-hair-wind")}>
        <div className={cn("relative h-full w-full", animated && "animate-breathe")}>
          <img
            src={girl.url}
            alt="A smiling woman in a red Santa outfit reaching out her hand"
            width={1152}
            height={1440}
            fetchPriority="high"
            className="h-full w-full object-contain object-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,0.55)]"
          />
          <img
            src={girlBlink.url}
            alt=""
            aria-hidden
            data-testid="girl-eyes-closed"
            data-closed={closed}
            style={GIRL_EYES}
            className={cn("absolute transition-opacity duration-75", closed ? "opacity-100" : "opacity-0")}
          />
        </div>
      </div>
    </div>
  );
}

type Present = { id: number; gx: number };

export function ChibiGirl({
  animated,
  className,
  label = "Chibi helper: tap for a present",
}: {
  animated: boolean;
  className?: string;
  label?: string;
}) {
  const closed = useBlink(animated);
  const [waving, setWaving] = useState(false);
  const [presents, setPresents] = useState<Present[]>([]);
  const nextId = useRef(0);

  const deliver = () => {
    setWaving(true);
    const batch = [0, 1, 2].map((i) => ({ id: nextId.current++, gx: -90 + i * 70 + Math.random() * 30 }));
    setPresents((p) => [...p, ...batch]);
    window.setTimeout(() => setWaving(false), 1200);
    window.setTimeout(() => setPresents((p) => p.filter((x) => !batch.includes(x))), 1900);
  };

  useEffect(() => {
    if (!animated) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = window.setInterval(() => {
      setWaving(true);
      window.setTimeout(() => setWaving(false), 1200);
    }, 9000);
    return () => window.clearInterval(t);
  }, [animated]);

  return (
    <button
      type="button"
      onClick={deliver}
      aria-label={label}
      className={cn("group relative block cursor-pointer rounded-full outline-hidden focus-visible:ring-3 focus-visible:ring-ring", className)}
    >
      <span className={cn("block", animated && "animate-floaty")}>
        <span className={cn("relative block origin-bottom", waving && "animate-wave")}>
          <img
            src={chibi.url}
            alt="Small chibi girl in a Santa outfit holding a glowing present"
            width={1024}
            height={1024}
            loading="lazy"
            className="h-auto w-full drop-shadow-[0_10px_24px_rgba(0,0,0,0.5)] transition-transform duration-300 group-hover:scale-105"
          />
          <img
            src={chibiBlink.url}
            alt=""
            aria-hidden
            style={CHIBI_EYES}
            className={cn("absolute transition-opacity duration-75", closed ? "opacity-100" : "opacity-0")}
          />
        </span>
      </span>
      {presents.map((p) => (
        <span
          key={p.id}
          aria-hidden
          style={{ "--gx": `${p.gx}px` } as React.CSSProperties}
          className="animate-gift-drop pointer-events-none absolute left-1/2 top-1/2 grid size-9 place-items-center rounded-lg bg-gradient-red text-gold shadow-gold"
        >
          <Gift className="size-5" />
        </span>
      ))}
    </button>
  );
}
