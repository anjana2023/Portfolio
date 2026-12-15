"use client";

import { useRef, useState } from "react";
import { projects, type Project } from "@/content/portfolio";
import { Section } from "./Heading";
import Image from "next/image";
export function Originals() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<Project | null>(null);
  const [activeImage, setActiveImage] = useState(0);
  // Native <dialog> gives focus trapping, Escape and focus restore for free.
  const show = (p: Project) => {
    setOpen(p);
    setActiveImage(0);
    dialog.current?.showModal();
  };

  return (
    <Section id="originals" eyebrow={`${projects.length} originals`} title="Originals">

      <ul className="rail">
        {projects.map((p) => (
          <li key={p.id}>
            <button
              onClick={() => show(p)}
              aria-haspopup="dialog"
              className={`group w-[78vw] max-w-sm overflow-hidden rounded-xl border border-white/10 bg-panel text-left transition duration-300 hover:-translate-y-2 hover:border-white/40`}
            >
              <div className="relative aspect-video overflow-hidden bg-black">
                {p.images.length > 0 ? (
                  <Image
                    src={p.images[0]}
                    alt={`${p.title} project screenshot`}
                    fill
                    sizes="(max-width: 640px) 78vw, 384px"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className={`poster tone-${p.tone} flex h-full flex-col justify-center p-7`}>
                    <span className="text-xs uppercase tracking-[0.3em] text-white/60">
                      {p.genre}
                    </span>
                    <h3 className="mt-4 font-display text-5xl uppercase text-white">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-xs text-white/60">
                      Enterprise Product
                    </p>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
              </div>

              <div className="p-5">
                <h3 className="font-display text-3xl uppercase text-white">
                  {p.title}
                </h3>

                <p className="mt-2 line-clamp-2 text-sm text-white/60">
                  {p.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-white/10 bg-white/5 px-2 py-1 text-[10px] text-white/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-5 border-t border-white/10 pt-4 text-xs font-bold uppercase tracking-widest text-white/80">
                  Explore Project ↗
                </div>
              </div>
            </button>
          </li>
        ))}
      </ul>


      <dialog
        ref={dialog}
        aria-labelledby="project-title"
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        onClose={() => {
          setOpen(null);
          setActiveImage(0);
        }}
       className="project-dialog m-auto max-h-[90dvh] w-[min(92vw,48rem)] overflow-y-auto overscroll-contain rounded-xl bg-panel p-0 text-white backdrop:bg-black/80"
      >
        {open && (
          <article>
            {/* Project screenshots or fallback poster */}
            {open.images.length > 0 ? (
              <div className="space-y-3 p-5">
                <div className="relative aspect-video overflow-hidden rounded-lg bg-black">
                  <Image
                    src={open.images[activeImage]}
                    alt={`${open.title} screenshot ${activeImage + 1}`}
                    fill
                    sizes="(max-width: 768px) 92vw, 768px"
                    className="object-contain"
                  />

                  {open.images.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveImage(
                            (prev) =>
                              (prev - 1 + open.images.length) % open.images.length
                          )
                        }
                        className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/70 px-4 py-2 text-xl text-white transition hover:bg-black"
                        aria-label="Previous screenshot"
                      >
                        ←
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setActiveImage(
                            (prev) => (prev + 1) % open.images.length
                          )
                        }
                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/70 px-4 py-2 text-xl text-white transition hover:bg-black"
                        aria-label="Next screenshot"
                      >
                        →
                      </button>
                    </>
                  )}
                </div>

                {/* Screenshot thumbnails */}
                {open.images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {open.images.map((img, index) => (
                      <button
                        key={img}
                        type="button"
                        onClick={() => setActiveImage(index)}
                        className={`relative h-16 w-24 shrink-0 overflow-hidden rounded-md border-2 transition ${activeImage === index
                            ? "border-white"
                            : "border-white/10 opacity-60 hover:opacity-100"
                          }`}
                        aria-label={`View screenshot ${index + 1}`}
                      >
                        <Image
                          src={img}
                          alt={`${open.title} thumbnail ${index + 1}`}
                          fill
                          sizes="96px"
                          className="object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}

                <p className="text-center text-xs text-white/40">
                  {activeImage + 1} / {open.images.length} screenshots
                </p>
              </div>
            ) : (
              /* MICA fallback when no screenshots are available */
              <div
                className={`poster tone-${open.tone} flex min-h-64 flex-col justify-end p-8`}
              >
                <span className="text-xs uppercase tracking-[0.3em] text-white/60">
                  {open.genre}
                </span>
                <h3
                  id="project-title"
                  className="mt-4 font-display text-6xl uppercase"
                >
                  {open.title}
                </h3>
                <p className="mt-2 text-sm text-white/60">
                  Enterprise Product · Project Overview
                </p>
              </div>
            )}

            {/* Project information */}
            <div className="space-y-4 p-6">
              <h3
                id={open.images.length > 0 ? "project-title" : undefined}
                className="font-display text-3xl uppercase"
              >
                {open.title}
              </h3>

              <p className="text-xs uppercase tracking-[0.25em] text-white/50">
                {open.genre}
              </p>

              <p className="text-sm leading-relaxed text-white/80">
                {open.summary}
              </p>

              <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-white/75 marker:text-brand">
                {open.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>

              {open.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {open.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-white/10 bg-white/5 px-2 py-1 text-xs text-white/60"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="flex flex-wrap gap-3 text-sm font-bold">
                {open.live && (
                  <a
                    href={open.live}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded bg-white px-5 py-2 text-black"
                  >
                    ▶ Live demo
                  </a>
                )}

                {open.repo && (
                  <a
                    href={open.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded bg-white/15 px-5 py-2"
                  >
                    GitHub ↗
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => dialog.current?.close()}
                  className="ml-auto cursor-pointer rounded border border-white/25 px-5 py-2"
                >
                  Close
                </button>
              </div>
            </div>
          </article>
        )}
      </dialog>
    </Section>
  );
}
