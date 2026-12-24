import { useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useInView } from "motion/react";
import { toast } from "sonner";
import {
  BadgeCheck, Bot, Briefcase, CalendarClock, Check, Clock, Code2, Copy, Eye, FileText, FolderLock, Globe2, Handshake,
  KeyRound, Laptop, Linkedin, Lock, MapPin, MessagesSquare, MonitorSmartphone, Power, Rocket, Send, ShieldCheck,
  Snowflake, Sparkles, TrendingUp, UserCheck, Users, type LucideIcon,
} from "lucide-react";
import { Reveal, SectionHeading } from "./Reveal";
import { DiscordIcon } from "./Hero";
import { CONTACT } from "./content";
import { cn } from "@/lib/utils";

function Section({ id, children, className }: { id: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={cn("relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28", className)}>
      <Garland />
      {children}
    </section>
  );
}

const BULBS = ["fill-primary", "fill-gold", "fill-emerald", "fill-snow"];

/** A string of twinkling lights that hangs above each section. */
function Garland() {
  return (
    <svg aria-hidden viewBox="0 0 1000 60" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-5 top-0 h-10 w-[calc(100%-2.5rem)] overflow-visible sm:inset-x-8 sm:w-[calc(100%-4rem)]">
      <path d="M0 6 Q125 52 250 6 T500 6 T750 6 T1000 6" fill="none" className="stroke-gold/40" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      {Array.from({ length: 16 }, (_, i) => {
        const x = 31.25 + i * 62.5;
        const t = (x % 250) / 250;
        const y = 6 + 46 * 2 * t * (1 - t);
        return (
          <ellipse key={i} cx={x} cy={y + 5} rx="4" ry="6" className={cn("bulb", BULBS[i % BULBS.length])} style={{ animationDelay: `${(i % 5) * 0.45}s` }} />
        );
      })}
    </svg>
  );
}

function IconCard({ icon: Icon, title, text, delay = 0 }: { icon: LucideIcon; title: string; text: string; delay?: number }) {
  return (
    <Reveal delay={delay}>
      <div className="glass-soft card-shine group relative h-full overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-gold">
        <Snowflake aria-hidden className="absolute -right-5 -top-5 size-24 text-gold/10 transition-transform duration-700 group-hover:rotate-90 group-hover:text-gold/25" />
        <span className="relative grid size-12 place-items-center rounded-2xl bg-gradient-red text-gold shadow-red transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
          <Icon className="size-6" />
        </span>
        <h3 className="relative mt-5 text-xl font-bold text-snow">{title}</h3>
        <p className="relative mt-2 leading-relaxed text-muted-foreground">{text}</p>
      </div>
    </Reveal>
  );
}

/* ---------- Opportunity ---------- */
const PILLARS = [
  { icon: MapPin, title: "Local presence & communication", text: "Your local market presence and communication abilities open doors and build client trust." },
  { icon: Code2, title: "Technical experience", text: "My technical experience and development skills turn every agreed requirement into delivered software." },
  { icon: Globe2, title: "International projects", text: "Together we gain access to international project opportunities neither of us reaches as easily alone." },
  { icon: TrendingUp, title: "Long-term agency growth", text: "Each completed project builds reputation and steady, long-term growth for our small agency." },
];

export function Opportunity() {
  return (
    <Section id="opportunity">
      <SectionHeading
        eyebrow="Opportunity"
        title="Small Agency Partnership"
        intro="A small remote software development agency built on two complementary strengths: your presence and communication, and my engineering."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PILLARS.map((p, i) => <IconCard key={p.title} {...p} delay={i * 0.08} />)}
      </div>
    </Section>
  );
}

/* ---------- Project sourcing ---------- */
const PLATFORMS = [
  { icon: Briefcase, name: "Mercor", text: "Vetted remote engineering roles and contract projects from international companies." },
  { icon: Bot, name: "AI training platforms", text: "Paid AI training, evaluation and data projects that need skilled technical contributors." },
  { icon: Linkedin, name: "LinkedIn", text: "Direct outreach, inbound leads and a professional profile that clients can verify." },
  { icon: Rocket, name: "Future international clients", text: "Referrals and repeat work as the agency's delivered projects and reputation grow." },
];

export function Sourcing() {
  return (
    <Section id="sourcing">
      <SectionHeading
        eyebrow="Project Sourcing"
        title="How We Would Find Projects"
        intro="We would start with platforms that already connect skilled teams with international work, then grow toward our own clients."
      />
      <div id="platforms" className="grid scroll-mt-28 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {PLATFORMS.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.08}>
            <div className="glass card-shine group relative h-full overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:-translate-y-2 hover:shadow-gold">
              <span aria-hidden className="absolute -right-8 -top-8 size-28 rounded-full bg-primary/25 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:bg-gold/25" />
              <span className="relative grid size-14 place-items-center rounded-2xl bg-night text-gold shadow-gold transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
                <p.icon className="size-7" />
              </span>
              <h3 className="relative mt-5 text-xl font-bold text-snow">{p.name}</h3>
              <p className="relative mt-2 leading-relaxed text-muted-foreground">{p.text}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ---------- Remote access ---------- */
const ACCESS = [
  { icon: KeyRound, title: "Explicit permission only", text: "Remote access happens only with your explicit permission, every time." },
  { icon: FolderLock, title: "Agreed accounts & resources", text: "Only the project-related accounts and resources we agree on in advance are used." },
  { icon: Eye, title: "You stay in control", text: "As the computer owner you can monitor any session and terminate it at any moment." },
  { icon: Lock, title: "No personal information", text: "There is no access to unrelated personal information, files or accounts." },
  { icon: ShieldCheck, title: "Clear boundaries", text: "Security and permission boundaries are clearly defined before any work begins." },
];

export function RemoteAccess() {
  return (
    <Section id="remote-access">
      <SectionHeading
        eyebrow="Our Partnership"
        title="Remote PC and Account Access"
        intro="Some platforms require a local device or account. This is how that would work, safely and on your terms."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {ACCESS.map((a, i) => <IconCard key={a.title} {...a} delay={i * 0.07} />)}
        <Reveal delay={0.35}>
          <div className="flex h-full flex-col justify-center rounded-3xl border border-emerald/50 bg-emerald/10 p-6">
            <BadgeCheck className="size-10 text-emerald" />
            <p className="mt-4 font-serif text-2xl italic text-snow">Your computer, your rules. Nothing happens without your "yes".</p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ---------- Responsibilities ---------- */
const MINE = [
  { title: "Project bidding", detail: "Finding suitable projects and submitting competitive bids." },
  { title: "Proposal writing", detail: "Writing clear, tailored proposals for each opportunity." },
  { title: "Technical planning", detail: "Architecture, estimates, milestones and tooling decisions." },
  { title: "Software development", detail: "Building, testing and reviewing the software itself." },
  { title: "Deployment and delivery", detail: "Shipping to production and handing over to the client." },
  { title: "Overall project execution", detail: "Keeping every project on time and on quality from start to finish." },
];
const YOURS = [
  { title: "Client communication", detail: "Being the friendly, reliable voice clients talk to." },
  { title: "Initial meetings", detail: "Joining first calls to introduce the agency and build trust." },
  { title: "Requirement discussions", detail: "Helping clarify what the client needs before work begins." },
];

function RoleCard({
  id, tone, icon: Icon, label, items, footer,
}: {
  id: string; tone: "red" | "green"; icon: LucideIcon; label: string; items: { title: string; detail: string }[]; footer?: string;
}) {
  const [openItem, setOpenItem] = useState<number | null>(0);
  return (
    <div
      id={id}
      className={cn(
        "glass h-full scroll-mt-28 rounded-[2rem] p-6 sm:p-8",
        tone === "red" ? "border-primary/60" : "border-emerald/60",
      )}
    >
      <div className="flex items-center gap-4">
        <span className={cn("grid size-14 shrink-0 place-items-center rounded-2xl text-snow", tone === "red" ? "bg-gradient-red shadow-red" : "bg-secondary")}>
          <Icon className="size-7" />
        </span>
        <h3 className="min-w-0 text-2xl font-extrabold uppercase tracking-wide text-snow">{label}</h3>
      </div>
      <ul className="mt-6 space-y-2">
        {items.map((it, i) => {
          const isOpen = openItem === i;
          return (
            <li key={it.title}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenItem(isOpen ? null : i)}
                className={cn(
                  "w-full rounded-2xl border px-4 py-3 text-left transition-colors",
                  isOpen ? "border-gold/50 bg-accent" : "border-transparent hover:bg-accent/60",
                )}
              >
                <span className="flex items-center gap-3 font-bold text-snow">
                  <span className={cn("grid size-6 shrink-0 place-items-center rounded-full", tone === "red" ? "bg-primary" : "bg-secondary")}>
                    <Check className="size-3.5" />
                  </span>
                  {it.title}
                </span>
                <motion.span
                  initial={false}
                  animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
                  className="block overflow-hidden pl-9 text-sm text-muted-foreground"
                >
                  <span className="block pt-1.5">{it.detail}</span>
                </motion.span>
              </button>
            </li>
          );
        })}
      </ul>
      {footer ? <p className="mt-5 rounded-2xl bg-emerald/10 px-4 py-3 text-sm text-snow">{footer}</p> : null}
    </div>
  );
}

export function Responsibilities() {
  return (
    <Section id="responsibilities">
      <SectionHeading eyebrow="Responsibilities" title="Who Does What" intro="Clear roles, so each of us can focus on what we do best. Tap an item to see more." />
      <div className="grid gap-6 lg:grid-cols-2">
        <Reveal><RoleCard id="my-responsibilities" tone="red" icon={Laptop} label="My Responsibilities" items={MINE} /></Reveal>
        <Reveal delay={0.12}>
          <RoleCard
            id="your-responsibilities"
            tone="green"
            icon={Users}
            label="Your Responsibilities"
            items={YOURS}
            footer="Your involvement is flexible and depends on your availability."
          />
        </Reveal>
      </div>
    </Section>
  );
}

/* ---------- Revenue ---------- */
function Counter({ to, run }: { to: number; run: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!run || !ref.current) return;
    const node = ref.current;
    const controls = animate(0, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => { node.textContent = String(Math.round(v)); },
    });
    return () => controls.stop();
  }, [run, to]);
  return <span ref={ref}>{to}</span>;
}

export function Revenue() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <Section id="revenue">
      <SectionHeading eyebrow="Benefits" title="Revenue Sharing" />
      <Reveal>
        <div ref={ref} className="glass ring-aurora relative mx-auto max-w-3xl overflow-hidden rounded-[2.5rem] p-8 text-center sm:p-12">
          <span aria-hidden className="absolute -left-16 -top-16 size-56 rounded-full bg-primary/30 blur-3xl" />
          <span aria-hidden className="absolute -bottom-20 -right-10 size-64 rounded-full bg-gold/20 blur-3xl" />
          <p className="relative text-sm font-bold uppercase tracking-[0.3em] text-gold">Proposed partner revenue share</p>
          <p className="glow-gold-text relative mt-4 font-serif text-7xl font-semibold lining-nums sm:text-9xl" aria-label="20 to 30 percent">
            <span className="text-gold-gradient">
              <Counter to={20} run={inView} />–<Counter to={30} run={inView} />%
            </span>
          </p>
          <div className="relative mx-auto mt-6 h-3 max-w-md overflow-hidden rounded-full bg-muted">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: inView ? "30%" : 0 }}
              transition={{ duration: 1.6, ease: "easeOut" }}
              className="h-full rounded-full bg-gradient-red"
            />
          </div>
          <p className="relative mx-auto mt-8 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Revenue is shared after a project is successfully completed and the client's payment has been received.
          </p>
          <p className="relative mx-auto mt-5 inline-flex items-center gap-2 rounded-full border border-emerald/50 bg-emerald/10 px-5 py-2 font-bold text-snow">
            <Handshake className="size-5 text-emerald" /> The percentage is open for discussion
          </p>
        </div>
      </Reveal>
    </Section>
  );
}

/* ---------- Working style ---------- */
const STYLE = [
  { icon: MonitorSmartphone, title: "Flexible remote collaboration", text: "We work together remotely, from wherever suits each of us." },
  { icon: Clock, title: "No fixed working hours", text: "No schedule to keep and no clocking in." },
  { icon: UserCheck, title: "Based on availability", text: "Your contributions depend on the time you actually have." },
  { icon: MessagesSquare, title: "Minimal client interaction", text: "Minimal client interaction can be arranged when necessary." },
];

export function WorkingStyle() {
  return (
    <Section id="working-style">
      <SectionHeading eyebrow="Benefits" title="Working Style" intro="Light, flexible and designed to fit around your life." />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {STYLE.map((s, i) => <IconCard key={s.title} {...s} delay={i * 0.08} />)}
      </div>
    </Section>
  );
}

/* ---------- Trust ---------- */
const TRUST = [
  { icon: KeyRound, title: "Account permissions", text: "Which accounts are used, and exactly what for." },
  { icon: CalendarClock, title: "Remote access schedule", text: "When sessions may happen, agreed ahead of time." },
  { icon: BadgeCheck, title: "Allowed activities", text: "What is allowed during a session, and what is not." },
  { icon: FileText, title: "Project file handling", text: "Where project files are stored and who can see them." },
  { icon: Power, title: "Session termination", text: "How you can end any session instantly." },
  { icon: ShieldCheck, title: "Privacy boundaries", text: "What stays private and is never touched." },
];

export function Trust() {
  const [checked, setChecked] = useState<boolean[]>(() => TRUST.map(() => false));
  const done = checked.filter(Boolean).length;
  return (
    <Section id="trust">
      <SectionHeading
        eyebrow="Our Partnership"
        title="Trust and Transparency"
        intro="Before we start, we agree on every point below together. Tick each one as you review it."
      />
      <Reveal>
        <div className="glass mx-auto max-w-4xl rounded-[2rem] p-6 sm:p-8">
          <div className="mb-6 flex items-center gap-4">
            <div className="h-2.5 min-w-0 flex-1 overflow-hidden rounded-full bg-muted">
              <motion.div animate={{ width: `${(done / TRUST.length) * 100}%` }} className="h-full rounded-full bg-emerald" />
            </div>
            <p className="shrink-0 text-sm font-bold text-snow" aria-live="polite">{done} of {TRUST.length} reviewed</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2">
            {TRUST.map((t, i) => {
              const on = checked[i] === true;
              return (
                <li key={t.title}>
                  <button
                    type="button"
                    role="checkbox"
                    aria-checked={on}
                    onClick={() => setChecked((c) => c.map((v, j) => (j === i ? !v : v)))}
                    className={cn(
                      "flex w-full items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5",
                      on ? "border-emerald/70 bg-emerald/10" : "border-border bg-accent/40 hover:border-gold/60",
                    )}
                  >
                    <span className={cn("mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg border-2 transition-colors", on ? "border-emerald bg-emerald text-night" : "border-gold/60 text-transparent")}>
                      <Check className="size-4" strokeWidth={3} />
                    </span>
                    <span className="min-w-0">
                      <span className="flex items-center gap-2 font-bold text-snow"><t.icon className="size-4 shrink-0 text-gold" /> {t.title}</span>
                      <span className="mt-1 block text-sm text-muted-foreground">{t.text}</span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          {done === TRUST.length ? (
            <p className="mt-6 flex items-center justify-center gap-2 text-center font-bold text-gold"><Sparkles className="size-5" /> Everything reviewed. Let's talk!</p>
          ) : null}
        </div>
      </Reveal>
    </Section>
  );
}

/* ---------- Contact ---------- */
async function copy(text: string, what: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(`${what} username copied`, { description: text });
  } catch {
    toast.error("Couldn't copy automatically", { description: text });
  }
}

export function Contact() {
  const copyBtn = "flex items-center justify-center gap-2 rounded-full border border-snow/40 px-4 py-2 text-sm font-bold text-snow transition-all hover:bg-snow/15 active:scale-95";
  return (
    <Section id="contact" className="pb-32">
      <SectionHeading eyebrow="Contact" title="Let's Collaborate" intro="If this sounds interesting, send me a message. I'm happy to answer any question." />
      <div className="mx-auto grid max-w-4xl gap-6 md:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-[2rem] bg-telegram p-7 text-snow shadow-[0_20px_50px_-15px_var(--telegram)] transition-transform duration-300 hover:-translate-y-1.5">
            <div className="flex items-center gap-4">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-snow/20"><Send className="size-7" /></span>
              <div className="min-w-0">
                <p className="text-sm font-bold uppercase tracking-widest">Telegram</p>
                <p className="truncate text-2xl font-extrabold">{CONTACT.telegram}</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={CONTACT.telegramUrl} target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full bg-snow px-5 py-2 text-sm font-extrabold text-night transition-transform hover:scale-105 active:scale-95">
                <Send className="size-4" /> Open Telegram
              </a>
              <button type="button" onClick={() => copy(CONTACT.telegram, "Telegram")} className={copyBtn}>
                <Copy className="size-4" /> Copy Telegram username
              </button>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="h-full rounded-[2rem] bg-discord p-7 text-snow shadow-[0_20px_50px_-15px_var(--discord)] transition-transform duration-300 hover:-translate-y-1.5">
            <div className="flex items-center gap-4">
              <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-snow/20"><DiscordIcon className="size-7" /></span>
              <div className="min-w-0">
                <p className="text-sm font-bold uppercase tracking-widest">Discord</p>
                <p className="truncate text-2xl font-extrabold">{CONTACT.discord}</p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={CONTACT.discordUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => void copy(CONTACT.discord, "Discord")}
                className="flex items-center gap-2 rounded-full bg-snow px-5 py-2 text-sm font-extrabold text-night transition-transform hover:scale-105 active:scale-95"
              >
                <DiscordIcon className="size-4" /> Open Discord
              </a>
              <button type="button" onClick={() => copy(CONTACT.discord, "Discord")} className={copyBtn}>
                <Copy className="size-4" /> Copy Discord username
              </button>
            </div>
          </div>
        </Reveal>
      </div>
      <Reveal delay={0.2} className="mt-10 text-center">
        <a
          href={CONTACT.telegramUrl}
          target="_blank"
          rel="noreferrer"
          className="relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-gradient-red px-10 py-4 text-xl font-extrabold text-primary-foreground shadow-red transition-transform hover:scale-105 active:scale-95"
        >
          <span aria-hidden className="sheen absolute inset-0" />
          <Handshake className="relative size-6" /> <span className="relative">Contact Me</span>
        </a>
        <p className="mt-10 font-script text-4xl text-gold">Merry Christmas!</p>
        <p className="mt-2 text-sm text-muted-foreground">Small Agency · Together for a bigger future</p>
      </Reveal>
    </Section>
  );
}
