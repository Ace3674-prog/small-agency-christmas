import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { MotionConfig } from "motion/react";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { SnowCanvas } from "@/components/site/SnowCanvas";
import { Controls } from "@/components/site/Controls";
import { ChibiGirl } from "@/components/site/Characters";
import { useMusicBox } from "@/components/site/useMusicBox";
import {
  Contact, Opportunity, RemoteAccess, Responsibilities, Revenue, Sourcing, Trust, WorkingStyle,
} from "@/components/site/Sections";
import { cn } from "@/lib/utils";

const TITLE = "Small Agency — A Christmas Partnership Proposal";
const DESCRIPTION =
  "Happy Christmas! A proposal to build a small remote software agency together: roles, project sourcing, revenue sharing and trust.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [snow, setSnow] = useState(2);
  const [animated, setAnimated] = useState(true);
  const [pastHero, setPastHero] = useState(false);
  const music = useMusicBox();

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar />
      <SnowCanvas intensity={snow} />
      <main>
        <Hero animated={animated} />
        <Opportunity />
        <Sourcing />
        <RemoteAccess />
        <Responsibilities />
        <Revenue />
        <WorkingStyle />
        <Trust />
        <Contact />
      </main>

      {/* the chibi helper follows along once the first screen is scrolled away */}
      <div
        className={cn(
          "fixed bottom-3 left-3 z-40 w-20 transition-all duration-500 sm:w-28",
          pastHero ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-10 opacity-0",
        )}
      >
        <ChibiGirl animated={animated} label="Chibi helper following along: tap for a present" />
      </div>

      <Controls
        snow={snow}
        onSnow={() => setSnow((s) => (s + 1) % 4)}
        music={music.playing}
        onMusic={music.toggle}
        animated={animated}
        onAnimated={() => setAnimated((a) => !a)}
      />
    </MotionConfig>
  );
}
