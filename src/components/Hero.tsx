import Image from "next/image";
import { profile, projects } from "@/content/portfolio";

export function Hero() {
  return (
    <section id="top" className="relative flex min-h-[92dvh] items-end overflow-x-clip bg-[radial-gradient(70%_80%_at_75%_40%,#4a0f22,transparent_70%)] px-5 pb-28 pt-[44dvh] md:items-center md:pt-0 md:px-14">
      <div aria-hidden={!profile.photo} className="pointer-events-none absolute inset-x-0 top-14 h-[48dvh] md:inset-y-0 md:left-auto md:top-16 md:h-auto md:w-1/2">
        {profile.photo ? (
          <Image src={profile.photo} alt={profile.fullName} fill priority sizes="(min-width: 768px) 50vw, 100vw" className="object-contain object-bottom" />
        ) : (
          <span className="grid h-full place-items-center font-display text-[24rem] leading-none text-white/10">{profile.firstName[0]}</span>
        )}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-ink to-transparent" />
      <div className="relative z-10 max-w-xl animate-rise md:max-w-[52%]">
        <p className="font-display tracking-[0.4em] text-white/70"><span className="text-brand">{profile.firstName[0]}</span> SERIES</p>
        <h1 className="font-display text-[clamp(5rem,16vw,11rem)] uppercase leading-[0.85]">{profile.firstName}</h1>
        <p className="font-display text-xl tracking-[0.5em] text-brand">THE SERIES</p>
        <p className="mt-4 flex flex-wrap gap-x-4 text-xs text-white/70">
          <span>{profile.location}</span><span>{profile.years}</span><span>{projects.length} Originals</span>
        </p>
        <p className="mt-2 text-xs font-bold uppercase tracking-[0.2em]">{profile.role}</p>
        <p className="mt-3 text-sm leading-relaxed text-white/75 md:text-base">{profile.tagline}</p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm font-bold">
          <a href="#originals" className="rounded bg-white px-6 py-2.5 text-black hover:bg-white/80">▶ Play Projects</a>
          <a href="#resume" className="rounded bg-white/15 px-6 py-2.5 backdrop-blur hover:bg-white/25">View Resume</a>
        </div>
      </div>
    </section>
  );
}
