"use client";

import { Fragment, useEffect, useState, type ReactNode } from "react";
import { SECTIONS, VIEWERS, type SectionId, type ViewerId } from "@/lib/sections";
import { Intro, ProfileGate } from "./Gate";
import { Hero } from "./Hero";
import { Nav } from "./Nav";
import { Outro } from "./Outro";

type Stage = "intro" | "gate" | "browse";
const KEY = "series:viewer";

export function Experience({ sections }: { sections: Record<SectionId, ReactNode> }) {
  const [stage, setStage] = useState<Stage>("intro");
  const [viewer, setViewer] = useState<ViewerId>("main");

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(KEY);
      if (saved && saved in VIEWERS) {
        setViewer(saved as ViewerId);
        setStage("browse");
      }
    } catch {}
  }, []);

  useEffect(() => {
    if (stage !== "intro") window.scrollTo({ top: 0, behavior: "instant" });
  }, [stage]);

  const choose = (id: ViewerId) => {
    setViewer(id);
    setStage("browse");
    try { sessionStorage.setItem(KEY, id); } catch {}
  };

  if (stage === "intro") return <Intro onDone={() => setStage("gate")} />;
  if (stage === "gate") return <ProfileGate onChoose={choose} />;

  const order = VIEWERS[viewer].order;
  return (
    <>
      <Nav order={order} viewer={viewer} onSwitch={() => setStage("gate")} />
      <main>
        <Hero />
        <section aria-labelledby="explore" className="relative z-10 -mt-12 px-5 md:px-14">
          <h2 id="explore" className="text-lg font-semibold">Continue Exploring</h2>
          <ul className="rail">
            {order.map((id, i) => (
              <li key={id}>
                <a href={`#${id}`} className={`poster tone-${["red", "violet", "blue", "amber", "green"][i % 5]} flex h-28 w-52 flex-col justify-end rounded-md p-3 transition hover:-translate-y-1 hover:brightness-125`}>
                  <span className="text-[10px] uppercase tracking-[0.25em] text-white/60">Episode {String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-2xl">{SECTIONS[id]}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
        {order.map((id) => <Fragment key={id}>{sections[id]}</Fragment>)}
      </main>
      <Outro onReplay={() => { try { sessionStorage.removeItem(KEY); } catch {} setStage("intro"); }} />
    </>
  );
}
