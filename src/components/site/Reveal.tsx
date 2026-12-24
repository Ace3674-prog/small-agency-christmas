import type { ReactNode } from "react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-3xl text-center">
      <p className="font-script text-4xl leading-none text-gold sm:text-5xl">{eyebrow}</p>
      <h2 className={cn("glow-gold-soft mt-2 font-serif text-4xl font-bold sm:text-6xl")}><span className="text-gold-gradient inline-block pb-2">{title}</span></h2>
      <div className="mx-auto mt-5 flex items-center justify-center gap-3 text-gold" aria-hidden>
        <span className="h-px w-24 bg-linear-to-r from-transparent to-gold" />
        <span className="animate-twinkle text-sm">✦</span>
        <span className="animate-spin-slow text-2xl">❄</span>
        <span className="animate-twinkle text-sm [animation-delay:1.3s]">✦</span>
        <span className="h-px w-24 bg-linear-to-l from-transparent to-gold" />
      </div>
      {intro ? <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{intro}</p> : null}
    </Reveal>
  );
}
