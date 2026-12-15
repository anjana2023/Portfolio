import { profile } from "@/content/portfolio";

export function Outro({ onReplay }: { onReplay: () => void }) {
  const links = [
    { label: "Email", href: profile.email && `mailto:${profile.email}` },
    { label: "LinkedIn", href: profile.linkedin },
    { label: "GitHub", href: profile.github },
  ].filter((l) => l.href);

  return (
    <footer className="reveal bg-[radial-gradient(60%_60%_at_50%_70%,#3c0b18,transparent)] px-5 py-32 text-center">
      <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-brand">The next episode</p>
      <h2 className="mt-3 font-display text-[clamp(3.5rem,11vw,9rem)] uppercase leading-none">To be continued…</h2>
      <p className="mt-6 font-semibold uppercase tracking-[0.3em]">{profile.fullName}</p>
      <p className="text-xs uppercase tracking-[0.3em] text-white/50">{profile.role}</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm font-bold">
        {links.map((l, i) => (
          <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className={`rounded px-6 py-2.5 ${i === 0 ? "bg-brand hover:bg-brand/80" : "border border-white/25 hover:bg-white/10"}`}>{l.label} ↗</a>
        ))}
        <button onClick={onReplay} className="cursor-pointer rounded border border-white/25 px-6 py-2.5 hover:bg-white/10">↻ Replay opening</button>
      </div>
    </footer>
  );
}
