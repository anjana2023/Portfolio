/** Each viewer profile sees the same story; only the running order changes. */
export const SECTIONS = {
  about: "About",
  originals: "Projects",
  picks: "Top Picks",
  journey: "Journey",
  skills: "Skills",
  resume: "Resume",
  contact: "Contact",
} as const;

export type SectionId = keyof typeof SECTIONS;

export const VIEWERS = {
  main: { name: "Anjana", blurb: "The full series, in order", tone: "red",
    order: ["picks", "originals", "about", "journey", "skills", "resume", "contact"] },
  recruiter: { name: "Recruiter", blurb: "Resume and skills first", tone: "blue",
    order: ["resume", "skills", "journey", "originals", "about", "picks", "contact"] },
  developer: { name: "Developer", blurb: "Projects and stack first", tone: "green",
    order: ["originals", "skills", "picks", "journey", "about", "resume", "contact"] },
  creative: { name: "Creative", blurb: "The story first", tone: "amber",
    order: ["about", "journey", "picks", "originals", "skills", "resume", "contact"] },
} as const satisfies Record<string, { name: string; blurb: string; tone: string; order: readonly SectionId[] }>;

export type ViewerId = keyof typeof VIEWERS;
