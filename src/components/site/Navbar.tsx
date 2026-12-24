import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight, Briefcase, ChevronDown, Gem, Handshake, Home, ListChecks, Mail, Menu, Snowflake, TreePine, X,
} from "lucide-react";
import { NAV_GROUPS, SECTION_IDS, scrollToSection } from "./content";
import { cn } from "@/lib/utils";

const ICONS = { opportunity: Briefcase, partnership: Handshake, responsibilities: ListChecks, benefits: Gem, contact: Mail } as const;

function useActiveSection() {
  const [active, setActive] = useState<string>("home");
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const id of SECTION_IDS) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);
  return active;
}

export function Navbar() {
  const active = useActiveSection();
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<number | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobileOpen(false);
      }
    };
    const onDown = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpen(null);
        setMobileOpen(false);
      }
    };
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const go = (id: string) => {
    setOpen(null);
    setMobileOpen(false);
    scrollToSection(id);
  };
  const hoverOpen = (id: string) => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    setOpen(id);
  };
  const hoverClose = () => {
    closeTimer.current = window.setTimeout(() => setOpen(null), 180);
  };

  return (
    <header ref={navRef} className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <div
        className={cn(
          "mx-auto flex max-w-[1500px] items-center justify-between gap-3 rounded-full px-3 py-2 transition-all duration-300 sm:px-4",
          scrolled || mobileOpen ? "glass" : "border border-transparent",
        )}
      >
        <button type="button" onClick={() => go("home")} className="flex shrink-0 items-center gap-3 text-left">
          <span className="grid size-11 place-items-center rounded-full bg-night/60 text-gold shadow-gold">
            <TreePine className="size-6" />
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-bold text-snow">Small Agency</span>
            <span className="block text-xs text-muted-foreground xl:hidden 2xl:block">Together for a bigger future</span>
          </span>
        </button>

        <nav aria-label="Main" className="glass hidden items-center rounded-full p-1 xl:flex">
          <button
            type="button"
            onClick={() => go("home")}
            aria-current={active === "home" ? "page" : undefined}
            className={cn(
              "flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-sm font-bold transition-colors 2xl:gap-2 2xl:px-4",
              active === "home" ? "bg-gradient-red text-primary-foreground shadow-red" : "text-snow hover:bg-accent",
            )}
          >
            <Home className="size-4" /> Home
          </button>
          {NAV_GROUPS.map((g) => {
            const Icon = ICONS[g.id as keyof typeof ICONS];
            const isActive = g.sections.includes(active);
            const isOpen = open === g.id;
            return (
              <div key={g.id} className="relative" onMouseEnter={() => hoverOpen(g.id)} onMouseLeave={hoverClose}>
                <button
                  type="button"
                  aria-haspopup="menu"
                  aria-expanded={isOpen}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setOpen(isOpen ? null : g.id)}
                  className={cn(
                    "flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-bold transition-colors 2xl:gap-2 2xl:px-3.5",
                    isActive ? "bg-gradient-red text-primary-foreground shadow-red" : "text-snow hover:bg-accent",
                  )}
                >
                  <Icon className="size-4" /> {g.label}
                  <ChevronDown className={cn("size-3.5 transition-transform duration-200", isOpen && "rotate-180")} />
                </button>
                <AnimatePresence>
                  {isOpen ? (
                    <motion.div
                      role="menu"
                      aria-label={g.label}
                      initial={{ opacity: 0, y: -8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -6, scale: 0.98 }}
                      transition={{ duration: 0.18 }}
                      className="glass absolute left-0 top-full mt-3 min-w-64 origin-top-left rounded-2xl p-2"
                    >
                      {g.items.map((it) => (
                        <button
                          key={it.label}
                          type="button"
                          role="menuitem"
                          onClick={() => go(it.target)}
                          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-snow transition-colors hover:bg-accent hover:text-gold"
                        >
                          <Snowflake className="size-4 shrink-0 text-gold" /> {it.label}
                        </button>
                      ))}
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => go("contact")}
            className="hidden items-center gap-2 whitespace-nowrap rounded-full bg-night/70 px-4 py-2.5 text-sm font-extrabold text-gold shadow-gold transition-transform hover:scale-105 active:scale-95 sm:flex"
          >
            <Handshake className="size-5" /> Let's Collaborate <ArrowRight className="size-4" />
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="glass grid size-11 place-items-center rounded-full text-snow xl:hidden"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.nav
            aria-label="Mobile"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="glass mx-auto mt-2 max-h-[75svh] max-w-[1500px] overflow-y-auto rounded-3xl p-3 xl:hidden"
          >
            <button
              type="button"
              onClick={() => go("home")}
              className={cn(
                "flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left font-bold",
                active === "home" ? "bg-gradient-red text-primary-foreground" : "text-snow",
              )}
            >
              <Home className="size-5" /> Home
            </button>
            {NAV_GROUPS.map((g) => {
              const Icon = ICONS[g.id as keyof typeof ICONS];
              const expanded = mobileGroup === g.id;
              return (
                <div key={g.id}>
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => setMobileGroup(expanded ? null : g.id)}
                    className={cn(
                      "mt-1 flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left font-bold",
                      g.sections.includes(active) ? "bg-gradient-red text-primary-foreground" : "text-snow",
                    )}
                  >
                    <Icon className="size-5" /> <span className="min-w-0 flex-1">{g.label}</span>
                    <ChevronDown className={cn("size-4 transition-transform", expanded && "rotate-180")} />
                  </button>
                  <AnimatePresence initial={false}>
                    {expanded ? (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        {g.items.map((it) => (
                          <button
                            key={it.label}
                            type="button"
                            onClick={() => go(it.target)}
                            className="flex w-full items-center gap-3 rounded-xl py-2.5 pl-12 pr-4 text-left text-sm font-semibold text-muted-foreground hover:text-gold"
                          >
                            <Snowflake className="size-3.5 text-gold" /> {it.label}
                          </button>
                        ))}
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </div>
              );
            })}
            <button
              type="button"
              onClick={() => go("contact")}
              className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-night/70 px-5 py-3 font-extrabold text-gold shadow-gold sm:hidden"
            >
              <Handshake className="size-5" /> Let's Collaborate
            </button>
          </motion.nav>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
