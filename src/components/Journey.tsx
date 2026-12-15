"use client";

import { useState } from "react";
import { profile, projects } from "@/content/portfolio";
import { resume } from "@/content/resume";
import { Section } from "./Heading";

type Episode = { title: string; meta: string; body: string; points?: string[]; tags?: string[] };

const job = (company: string): Episode[] =>
  resume.experience
    .filter((j) => j.company === company)
    .map((j) => ({ title: j.role, meta: `${j.company}, ${j.place} · ${j.period}`, body: j.points[0], points: j.points.slice(1) }));

const degree = (short: string): Episode[] =>
  resume.education
    .filter((e) => e.degree.includes(`(${short})`))
    .map((e) => ({ title: short, meta: `${e.school} · ${e.period}`, body: e.degree }));

const SEASONS = [
  { title: "The Beginning", years: "2020 – 2024", episodes: [...degree("BCA"), ...job("Brototype")] },
  { title: "Building Real Products", years: "2024 – 2026", episodes: [...job("Bootlabs"), ...degree("MCA")] },
  {
    title: "The Originals",
    years: `${projects.length} projects`,
    episodes: projects.map((p) => ({ title: p.title, meta: p.genre, body: p.summary, tags: p.tags })),
  },
  {
    title: "Levelling Up",
    years: `${resume.certifications.length} certificates`,
    episodes: resume.certifications.map((c) => {
      const cut = c.indexOf(", ");
      return { title: c.slice(0, cut), meta: c.slice(cut + 2), body: "Certification" };
    }),
  },
  {
    title: "What's Next",
    years: "Now",
    episodes: [{ title: profile.location, meta: "Open to opportunities", body: `Looking for ${profile.role} roles.` }],
  },
];

const TONES = ["red", "amber", "blue", "violet", "green"];

export function Journey() {
  const [current, setCurrent] = useState(1);
  const season = SEASONS[current];

  return (
    <Section id="journey" eyebrow={`${SEASONS.length} seasons`} title="My Journey">
      <div className="flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Seasons">
        {SEASONS.map((s, i) => (
          <button key={s.title} aria-pressed={i === current} onClick={() => setCurrent(i)} className="shrink-0 cursor-pointer rounded-xl border border-white/10 px-5 py-2 text-left text-white/60 hover:text-white aria-pressed:border-white aria-pressed:bg-white aria-pressed:text-black">
            <span className="block text-[10px] uppercase tracking-[0.2em]">Season {i + 1} · {s.years}</span>
            <span className="text-sm font-semibold">{s.title}</span>
          </button>
        ))}
      </div>
      <ul key={season.title} className="mt-8 grid animate-rise items-start gap-4 md:grid-cols-2 lg:grid-cols-3">
        {season.episodes.map((e: Episode, i) => (
          <li key={e.title} className="overflow-hidden rounded-xl border border-white/10 bg-panel transition hover:-translate-y-1 hover:border-white/40">
            <div className={`poster tone-${TONES[i % TONES.length]} flex min-h-32 flex-col justify-end p-5`}>
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/60">Episode {i + 1}</span>
              <h3 className="font-display text-3xl leading-none">{e.title}</h3>
              <p className="mt-1 text-xs text-white/65">{e.meta}</p>
            </div>
            <div className="p-5 text-sm text-white/80">
              <p>{e.body}</p>
              {e.tags && <p className="mt-3 text-xs text-white/50">{e.tags.join(" · ")}</p>}
              {e.points && e.points.length > 0 && (
                <details className="mt-3">
                  <summary className="cursor-pointer text-xs font-bold uppercase tracking-[0.2em] text-brand">More from this episode</summary>
                  <ul className="mt-3 list-disc space-y-1 pl-4 text-white/70">
                    {e.points.map((p) => <li key={p}>{p}</li>)}
                  </ul>
                </details>
              )}
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}