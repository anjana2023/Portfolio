"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { profile } from "@/content/portfolio";
import { VIEWERS, type ViewerId } from "@/lib/sections";

export function Intro({ onDone }: { onDone: () => void }) {
  const done = useRef(onDone);
  done.current = onDone;
  useEffect(() => {
    const t = setTimeout(() => done.current(), 6000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden bg-[radial-gradient(circle_at_50%_55%,#2a0d22,#0c0a14_65%)] text-center">
      {profile.photo && (
        <div className="animate-portrait pointer-events-none absolute -inset-x-[18%] bottom-0 h-[72dvh] md:inset-x-0">
          <Image src={profile.photo} alt={profile.fullName} fill priority sizes="100vw" className="object-contain object-bottom" />
        </div>
      )}
      <div className="absolute inset-x-0 top-[5dvh] px-4">
        <h1 className="animate-title font-display text-[clamp(4.5rem,min(22vw,22dvh),14rem)] uppercase leading-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.6)]">{profile.firstName}</h1>
        <p className="animate-rise font-display text-xl tracking-[0.6em] text-brand [animation-delay:700ms]">THE SERIES</p>
      </div>
      <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center gap-4 bg-gradient-to-t from-ink via-ink/80 to-transparent px-4 pb-[6dvh] pt-24">
        <p className="animate-rise text-xs uppercase tracking-[0.3em] text-white/80 [animation-delay:1500ms]">{profile.role}</p>
        <button onClick={onDone} className="animate-rise cursor-pointer rounded-full bg-white px-8 py-2.5 text-sm font-bold text-black [animation-delay:1800ms] hover:bg-white/80">
          ▶ PLAY
        </button>
      </div>
    </div>
  );
}

const ICONS: Record<ViewerId, string> = { main: profile.firstName[0], recruiter: "R", developer: "</>", creative: "✦" };

export function ProfileGate({ onChoose }: { onChoose: (id: ViewerId) => void }) {
  return (
    <main className="grid min-h-dvh place-content-center justify-items-center gap-10 px-6 py-12 text-center">
      <h1 className="animate-rise text-3xl font-medium md:text-5xl">Who&apos;s watching?</h1>
      <ul className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4 md:gap-8">
        {(Object.keys(VIEWERS) as ViewerId[]).map((id, i) => (
          <li key={id} className="animate-rise" style={{ animationDelay: `${i * 90}ms` }}>
            <button onClick={() => onChoose(id)} className="group w-full max-w-40 cursor-pointer">
              <span className={`poster tone-${VIEWERS[id].tone} grid aspect-square place-items-center rounded-lg border-2 border-transparent relative overflow-hidden font-display text-6xl transition group-hover:scale-105 group-hover:border-white`}>
                {id === "main" && profile.avatar ? <Image src={profile.avatar} alt="" fill sizes="160px" className="object-cover" /> : ICONS[id]}
              </span>
              <span className="mt-3 block font-semibold">{VIEWERS[id].name}</span>
              <span className="mt-1 block text-xs text-white/55">{VIEWERS[id].blurb}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className="max-w-sm text-sm text-white/50">Every profile watches the same story. It only changes what plays first.</p>
    </main>
  );
}
