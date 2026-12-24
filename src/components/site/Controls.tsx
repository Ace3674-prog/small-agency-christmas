import { useEffect, useState } from "react";
import { ArrowUp, Music, Snowflake, Sparkles, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

const SNOW_LABELS = ["Snow off", "Light snow", "Snow", "Heavy snow"] as const;

export function Controls({
  snow, onSnow, music, onMusic, animated, onAnimated,
}: {
  snow: number; onSnow: () => void; music: boolean; onMusic: () => void; animated: boolean; onAnimated: () => void;
}) {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const btn =
    "glass relative grid size-12 place-items-center rounded-full text-snow transition-transform hover:scale-110 active:scale-95 outline-hidden focus-visible:ring-3 focus-visible:ring-ring";

  return (
    <div className="fixed bottom-4 right-3 z-40 flex flex-col gap-2.5 sm:right-5">
      <button type="button" onClick={onMusic} aria-pressed={music} aria-label={music ? "Turn music off" : "Turn music on"} title="Christmas music" className={cn(btn, music && "text-gold shadow-gold")}>
        {music ? <Music className="size-5" /> : <VolumeX className="size-5" />}
      </button>
      <button type="button" onClick={onSnow} aria-label={`Snow intensity: ${SNOW_LABELS[snow] ?? ""}`} title={SNOW_LABELS[snow]} className={cn(btn, snow > 0 && "text-gold")}>
        <Snowflake className="size-5" />
        <span className="absolute -right-0.5 -top-0.5 grid size-5 place-items-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">{snow}</span>
      </button>
      <button type="button" onClick={onAnimated} aria-pressed={animated} aria-label={animated ? "Pause character animation" : "Play character animation"} title="Character animation" className={cn(btn, animated && "text-gold")}>
        <Sparkles className="size-5" />
      </button>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Back to top"
        title="Back to top"
        className={cn(btn, "transition-all", showTop ? "opacity-100" : "pointer-events-none opacity-0")}
      >
        <ArrowUp className="size-5" />
      </button>
    </div>
  );
}
