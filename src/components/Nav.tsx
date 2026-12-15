"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { profile } from "@/content/portfolio";
import { SECTIONS, VIEWERS, type SectionId, type ViewerId } from "@/lib/sections";

export function Nav({ order, viewer, onSwitch }: { order: readonly SectionId[]; viewer: ViewerId; onSwitch: () => void }) {
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    order.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, [order]);

  return (
    <header className={`fixed inset-x-0 top-0 z-30 transition-colors ${solid ? "bg-ink/95 backdrop-blur" : "bg-gradient-to-b from-black/70 to-transparent"}`}>
      <nav aria-label="Primary" className="flex items-center gap-6 px-5 py-3 md:px-14">
        <a href="#top" className="shrink-0 font-display text-2xl tracking-wider">
          <span className="text-brand">{profile.firstName[0]}</span> SERIES
        </a>
        <ul className="flex flex-1 gap-5 overflow-x-auto text-sm whitespace-nowrap">
          {order.map((id) => (
            <li key={id}>
              <a href={`#${id}`} aria-current={active === id ? "true" : undefined} className="block py-1 text-white/65 hover:text-white aria-[current]:font-semibold aria-[current]:text-white">
                {SECTIONS[id]}
              </a>
            </li>
          ))}
        </ul>
        <button onClick={onSwitch} aria-label={`Switch profile, watching as ${VIEWERS[viewer].name}`} className={`poster tone-${VIEWERS[viewer].tone} relative size-8 shrink-0 cursor-pointer overflow-hidden rounded font-display text-lg`}>
          {viewer === "main" && profile.avatar ? <Image src={profile.avatar} alt="" fill sizes="32px" className="object-cover" /> : VIEWERS[viewer].name[0]}
        </button>
      </nav>
    </header>
  );
}
