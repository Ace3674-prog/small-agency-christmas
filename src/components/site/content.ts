export const CONTACT = {
  telegram: "@Ren55555512",
  telegramUrl: "https://t.me/Ren55555512",
  discord: "mori_02951",
  discordUrl: "https://discord.com/app",
} as const;

export type NavLink = { label: string; target: string };
export type NavGroup = { id: string; label: string; target: string; sections: string[]; items: NavLink[] };

export const NAV_GROUPS: NavGroup[] = [
  {
    id: "opportunity",
    label: "Opportunity",
    target: "opportunity",
    sections: ["opportunity", "sourcing"],
    items: [
      { label: "Why Now?", target: "opportunity" },
      { label: "Find Projects", target: "sourcing" },
      { label: "Platforms (Mercor, LinkedIn)", target: "platforms" },
    ],
  },
  {
    id: "partnership",
    label: "Our Partnership",
    target: "remote-access",
    sections: ["remote-access", "trust"],
    items: [
      { label: "Remote PC & Account Access", target: "remote-access" },
      { label: "Trust & Transparency", target: "trust" },
    ],
  },
  {
    id: "responsibilities",
    label: "Responsibilities",
    target: "responsibilities",
    sections: ["responsibilities"],
    items: [
      { label: "My Responsibilities", target: "my-responsibilities" },
      { label: "Your Responsibilities", target: "your-responsibilities" },
    ],
  },
  {
    id: "benefits",
    label: "Benefits",
    target: "revenue",
    sections: ["revenue", "working-style"],
    items: [
      { label: "Revenue Sharing", target: "revenue" },
      { label: "Working Style", target: "working-style" },
    ],
  },
  {
    id: "contact",
    label: "Contact",
    target: "contact",
    sections: ["contact"],
    items: [
      { label: "Telegram", target: "contact" },
      { label: "Discord", target: "contact" },
    ],
  },
];

export const SECTION_IDS = [
  "home",
  "opportunity",
  "sourcing",
  "remote-access",
  "responsibilities",
  "revenue",
  "working-style",
  "trust",
  "contact",
] as const;

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  history.replaceState(null, "", id === "home" ? " " : `#${id}`);
}
