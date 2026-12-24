import { motion } from "motion/react";
import { ArrowRight, Handshake, Rocket, Send } from "lucide-react";
import village from "@/assets/village.webp.asset.json";
import { ChibiGirl, SantaGirl } from "./Characters";
import { CONTACT, scrollToSection } from "./content";
import { cn } from "@/lib/utils";

const LIGHTS = [
  [6, 18], [12, 34], [3, 52], [17, 61], [24, 44], [71, 22], [76, 31], [83, 26], [90, 40], [95, 58],
  [66, 52], [58, 68], [88, 72], [45, 12], [36, 24], [54, 8], [80, 12], [28, 76],
] as const;

export function DiscordIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M20.3 4.4A19.8 19.8 0 0 0 15.4 3l-.2.5a18.300 18.300 0 0 1 4.300 2.100 15.500 15.500 0 0 0-15 0A18.300 18.300 0 0 1 8.800 3.500L8.600 3a19.800 19.800 0 0 0-4.900 1.400C.6 9 -.2 13.500.2 17.900a19.900 19.900 0 0 0 6 3l1.300-2.100a12.900 12.900 0 0 1-2-1l.5-.4a14.200 14.200 0 0 0 12 0l.5.400a12.900 12.900 0 0 1-2 1l1.300 2.100a19.900 19.900 0 0 0 6-3c.5-5.100-.8-9.600-3.500-13.500ZM8.500 15.300c-1.200 0-2.100-1.100-2.100-2.400s.9-2.400 2.100-2.400 2.200 1.100 2.100 2.400c0 1.300-.9 2.400-2.100 2.400Zm7 0c-1.200 0-2.100-1.100-2.100-2.400s.9-2.400 2.100-2.400 2.200 1.100 2.100 2.400c0 1.300-.9 2.400-2.100 2.400Z" />
    </svg>
  );
}

export function Hero({ animated }: { animated: boolean }) {
  return (
    <section id="home" className="relative flex min-h-svh flex-col overflow-hidden lg:block lg:h-svh lg:min-h-[720px]">
      <img
        src={village.url}
        alt=""
        aria-hidden
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-linear-to-b from-night/55 via-transparent to-background" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-background to-transparent" />

      {/* twinkling lights and floating stars */}
      <div aria-hidden className="absolute inset-0">
        {LIGHTS.map(([x, y], i) => (
          <span
            key={i}
            style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${(i * 0.37) % 2.6}s` }}
            className={cn(
              "absolute size-1.5 rounded-full bg-gold shadow-[0_0_12px_4px_rgba(255,220,140,0.7)]",
              animated ? "animate-twinkle" : "opacity-60",
            )}
          />
        ))}
        {animated
          ? [14, 38, 52, 67, 86].map((x, i) => (
              <span
                key={x}
                style={{ left: `${x}%`, bottom: `${10 + i * 9}%`, animationDelay: `${i * 1.3}s` }}
                className="animate-drift absolute text-lg text-gold"
              >
                ✦
              </span>
            ))
          : null}
      </div>

      {/* headline */}
      <div className="relative z-10 px-5 pt-28 text-center lg:absolute lg:left-[44%] lg:right-[12%] lg:top-1/2 lg:-translate-y-[52%] lg:px-0 lg:pt-0">
        <motion.h1
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="glow-gold-text font-script leading-[0.95]"
        >
          <span className="text-gold-gradient block pr-[18%] text-[clamp(4.2rem,10vw,10rem)]">Happy</span>
          <span className="text-gold-gradient block px-4 pb-4 text-[clamp(4.6rem,11vw,11rem)]">Christmas</span>
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="font-serif text-2xl italic text-snow drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] sm:text-3xl">
            A New Opportunity to Build Something Together
          </p>
          <div className="mx-auto mt-4 flex items-center justify-center gap-3 text-gold" aria-hidden>
            <span className="h-px w-24 bg-gold/60" />
            <span className="text-2xl">❄</span>
            <span className="h-px w-24 bg-gold/60" />
          </div>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection("opportunity")}
              className="group relative flex items-center gap-3 overflow-hidden rounded-full bg-gradient-red px-8 py-4 text-lg font-extrabold text-primary-foreground shadow-red transition-transform hover:scale-105 active:scale-95"
            >
              <span aria-hidden className="sheen absolute inset-0" />
              <Rocket className="relative size-6" />
              <span className="relative">Explore Partnership</span>
              <ArrowRight className="relative size-5 transition-transform group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="flex items-center gap-3 rounded-full bg-night/70 px-7 py-4 text-lg font-extrabold text-gold shadow-gold backdrop-blur-sm transition-transform hover:scale-105 active:scale-95 lg:hidden"
            >
              <Handshake className="size-6" /> Let's Collaborate
            </button>
          </div>
        </motion.div>
      </div>

      {/* main character */}
      <motion.div
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.15 }}
        className="relative z-[5] mx-auto mt-auto aspect-[4/5] h-[52svh] max-w-full lg:absolute lg:bottom-0 lg:left-[5%] lg:mt-0 lg:h-[88%]"
      >
        <SantaGirl animated={animated} className="h-full w-full" />
      </motion.div>

      {/* chibi helper */}
      <div className="absolute left-0 top-[56%] z-20 w-24 sm:w-32 lg:left-auto lg:right-0 lg:top-[22%] lg:w-[17vw] lg:max-w-72">
        <ChibiGirl animated={animated} />
      </div>

      {/* contact panel */}
      <div className="glass absolute bottom-6 right-20 z-20 hidden rounded-3xl p-4 lg:block">
        <p className="mb-3 flex items-center gap-2 text-lg font-bold text-snow">
          <Send className="size-5 text-gold" /> Contact Us
        </p>
        <div className="flex gap-3">
          <a
            href={CONTACT.telegramUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2.5 rounded-xl bg-telegram px-4 py-2 text-snow transition-transform hover:scale-105"
          >
            <Send className="size-6" />
            <span className="leading-tight">
              <span className="block text-sm font-bold">Telegram</span>
              <span className="block text-xs">{CONTACT.telegram}</span>
            </span>
          </a>
          <button
            type="button"
            onClick={() => scrollToSection("contact")}
            className="flex items-center gap-2.5 rounded-xl bg-discord px-4 py-2 text-left text-snow transition-transform hover:scale-105"
          >
            <DiscordIcon className="size-6" />
            <span className="leading-tight">
              <span className="block text-sm font-bold">Discord</span>
              <span className="block text-xs">{CONTACT.discord}</span>
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
