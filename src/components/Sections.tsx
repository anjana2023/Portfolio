import type { IconType } from "react-icons";
import { SiNextdotjs, SiNodedotjs, SiReact, SiTypescript } from "react-icons/si";
import { TbCloud, TbCode } from "react-icons/tb";
import { profile, projects, topPicks } from "@/content/portfolio";
import { Section } from "./Heading";

const ICONS: Record<string, IconType> = {
  "React.js": SiReact,
  "Next.js": SiNextdotjs,
  TypeScript: SiTypescript,
  "Node.js": SiNodedotjs,
  Sailor: TbCloud,
};

export function About() {
  const facts = [
    ["Role", profile.role],
    ["Based in", profile.location],
    ["Experience", profile.years],
    ["Primary stack", "React, Next.js, TypeScript, Node.js"],
  ];
  return (
    <Section id="about" eyebrow="The pilot" title="About Me">
      <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
        <blockquote className="max-w-2xl text-2xl font-light leading-snug md:text-4xl">“{profile.tagline}”</blockquote>
        <dl className="divide-y divide-white/10">
          {facts.map(([k, v]) => (
            <div key={k} className="py-3">
              <dt className="text-[10px] uppercase tracking-[0.25em] text-white/45">{k}</dt>
              <dd className="mt-1 text-sm font-semibold">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}

export function TopPicks() {
  return (
    <Section id="picks" eyebrow="Top 5 today" title={`${profile.firstName}'s Top Picks`}>
      <p className="mb-6 max-w-2xl text-sm text-white/60">
        The tools I reach for first, and the project I am proudest of. Each card shows where it was used.
      </p>
      <ol className="rail">
        {topPicks.map((p, i) => {
          const Icon = ICONS[p.title] ?? TbCode;
          const project = p.projectId ? projects.find((x) => x.id === p.projectId) : undefined;
          // Tools: list every project whose tags include this tool. Project pick: show its own stack.
          const chips = project
            ? project.tags
            : projects.filter((x) => p.match && x.tags.includes(p.match)).map((x) => x.title);
          return (
            <li key={p.title} className="flex items-end">
              <span aria-hidden className="-mr-5 font-display text-[12rem] leading-[0.78] text-ink [-webkit-text-stroke:2px_#77727f]">{i + 1}</span>
              <article className={`poster tone-${p.tone} group relative flex h-[27rem] w-72 flex-col overflow-hidden rounded-xl border border-white/10 transition duration-300 hover:-translate-y-2 hover:border-white/50`}>
                <div className="relative grid flex-1 place-items-center">
                  <span className="absolute right-3 top-3 rounded-full bg-black/40 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] backdrop-blur">{p.kind}</span>
                  <Icon aria-hidden className="size-24 drop-shadow-[0_8px_24px_rgba(0,0,0,0.5)] transition duration-300 group-hover:scale-110" />
                </div>
                <div className="space-y-3 bg-gradient-to-t from-black/85 via-black/60 to-transparent p-5 pt-10">
                  <div>
                    <h3 className="font-display text-4xl leading-none">{p.title}</h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/60">{p.note}</p>
                  </div>
                  <p className="text-sm leading-snug text-white/80">{p.blurb}</p>
                  {chips.length > 0 && (
                    <div>
                      <p className="mb-1.5 text-[10px] uppercase tracking-[0.2em] text-white/45">{project ? "Built with" : "Used in"}</p>
                      <ul className="flex flex-wrap gap-1.5">
                        {chips.map((c) => (
                          <li key={c} className="rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 text-[11px]">{c}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}