/**
 * All home page copy lives here, so wording can change without touching layout.
 * Voice rules (doc 06): warm, short, local. Say "tip", never "donation" or "contribution".
 */

// TODO: replace with the real contact details before launch.
export const contact = {
  email: "hello@tipchip.co.za",
  whatsappNumber: "27000000000", // international format, no "+" or spaces
  whatsappLabel: "WhatsApp us",
};

export const nav = {
  links: [
    { label: "How it works", href: "#how-it-works" },
    { label: "For guards", href: "#guards" },
    { label: "For partners", href: "#partners" },
    { label: "The pilot", href: "#pilot" },
  ],
  cta: { label: "Contact us", href: "#contact" },
};

export const hero = {
  titleLead: "No More",
  titleHighlight: "NextTimeMyMan!",
  body: "Tip your car guard with your phone. Scan, pick an amount, done. No cash, no app, no sign-up.",
  bodyStrong: "The guard keeps every rand.",
  primary: { label: "Try a tip", href: "#try" },
  secondary: { label: "Bring tipchip to your site", href: "#partners" },
};

export const tipDemo = {
  guardName: "Sipho",
  guardRole: "Car guard · Kwena Square",
  amounts: [10, 20, 30],
  defaultAmount: 20,
  fee: 2,
  confirmLabel: "Confirm tip",
  thanks: "Thank you! Sipho appreciates it.",
  demoNote: "Just a demo. No money moves.",
};

export const whyItWorks = {
  eyebrow: "Why it works",
  title: "Built for the moment someone says “no cash”.",
  stats: [
    { value: "20s", label: "to tip, start to finish" },
    { value: "R0", label: "taken from the guard’s tip" },
    { value: "0", label: "apps to download" },
  ],
};

export const howItWorks = {
  eyebrow: "How it works",
  title: ["Scan.", "Choose.", "Done."],
  steps: [
    {
      title: "Scan or tap",
      body: "Point your camera at the guard’s lanyard. Tap-to-tip bracelets are on the way.",
    },
    {
      title: "Choose an amount",
      body: "R10, R20, R30 or your own. You see the guard’s photo and name first.",
    },
    {
      title: "Pay and go",
      body: "Apple Pay, Google Pay or card. A small fee shows up front. The guard gets the full tip.",
    },
  ],
  safety: "Safe to scan: real codes always show tipchip.co.za underneath. If not, don’t pay.",
};

export const forGuards = {
  eyebrow: "For guards",
  title: ["Every rand.", "Straight to you."],
  points: [
    { title: "You keep every rand", note: "The tipper pays the fee" },
    { title: "Safer than cash", note: "Less to carry home" },
    { title: "A profile you’re proud of", note: "Photo, name, badge" },
  ],
  cta: { label: "Want to join? Talk to us", href: "#hello" },
  calendar: {
    title: "Sipho’s month",
    tag: "Example",
    // Days in a 28-day month on which Sipho received tips.
    tipDays: [1, 2, 3, 5, 6, 7, 8, 10, 12, 13, 14, 15, 16, 17, 19, 20, 21, 22, 23, 24, 26, 27, 28],
    total: "R940",
    totalNote: "in tips this month. All of it Sipho’s.",
  },
};

export const forPartners = {
  eyebrow: "For centres and partners",
  titleLead: "Bring tipchip to your",
  titleHighlight: "car park.",
  body: "For shopping centres, parking operators and fuel groups. Happier shoppers, a better-run parking area, and a good story to tell.",
  benefits: [
    "More income for guards",
    "Less cash changing hands",
    "Happier shoppers",
    "We brief the guards",
    "Free to pilot",
  ],
  form: {
    title: "Talk to us",
    fields: {
      name: "Your name",
      company: "Centre or company",
      reply: "Email or phone",
      message: "Anything else? (optional)",
    },
    submit: "Send message",
    note: "Opens your email app with the message ready to send.",
  },
};

export const pilot = {
  eyebrow: "The pilot",
  label: "The pilot · Johannesburg",
  badge: "No money is taken",
  start: "18.01",
  end: "14.02",
  year: "2027",
  sites: ["Kwena Square", "Retail Crossing"],
  callout: "Spot a tipchip lanyard? Give it a scan.",
  timeline: [
    { when: "4–10 Jan", what: "Soft test" },
    { when: "18 Jan – 14 Feb", what: "Main pilot" },
    { when: "Late Feb", what: "Results" },
  ],
};

export const sayHello = {
  title: "Say hello.",
  body: "Guard, centre manager, or just curious? We’d love to hear from you.",
};

export const footer = {
  slogan: "No More NextTimeMyMan!",
  copyright: "© 2026 tipchip · tipchip.co.za",
  privacy: { label: "Privacy notice", href: "#" }, // TODO: link once the POPIA notice page exists
};
